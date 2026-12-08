package com.boxstay.api.auth.service;

import com.boxstay.api.auth.entity.UserEntity;
import com.boxstay.api.auth.model.AuthResponse;
import com.boxstay.api.auth.model.LoginRequest;
import com.boxstay.api.auth.model.SignupRequest;
import com.boxstay.api.auth.repository.UserRepository;
import com.boxstay.api.config.JwtTokenProvider;
import com.boxstay.api.core.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @Transactional
    public AuthResponse signup(SignupRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new BusinessException(HttpStatus.CONFLICT, "이미 가입된 이메일입니다.");
        }

        UserEntity user = UserEntity.builder()
                .email(email)
                .password(passwordEncoder.encode(request.getPassword()))
                .name(request.getName().trim())
                .phone(request.getPhone())
                .role("USER")
                .build();

        userRepository.save(user);
        return buildAuthResponse(user);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new BusinessException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다."));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BusinessException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다.");
        }

        return buildAuthResponse(user);
    }

    @Transactional(readOnly = true)
    public AuthResponse demoLogin(String type) {
        String email = "host".equalsIgnoreCase(type) ? "host@boxstay.kr" : "guest@boxstay.kr";
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new BusinessException(HttpStatus.NOT_FOUND, "데모 계정을 찾을 수 없습니다."));
        return buildAuthResponse(user);
    }

    private AuthResponse buildAuthResponse(UserEntity user) {
        String token = jwtTokenProvider.createToken(user.getId(), user.getEmail(), user.getRole());
        return AuthResponse.builder()
                .accessToken(token)
                .user(AuthResponse.UserDto.from(user))
                .build();
    }
}
