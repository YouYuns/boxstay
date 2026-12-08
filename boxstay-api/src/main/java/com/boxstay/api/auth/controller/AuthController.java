package com.boxstay.api.auth.controller;

import com.boxstay.api.auth.entity.UserEntity;
import com.boxstay.api.auth.model.AuthResponse;
import com.boxstay.api.auth.model.LoginRequest;
import com.boxstay.api.auth.model.SignupRequest;
import com.boxstay.api.auth.service.AuthService;
import com.boxstay.api.core.base.BaseController;
import com.boxstay.api.core.model.SingleResult;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController extends BaseController {

    private final AuthService authService;

    @PostMapping("/signup")
    public SingleResult<AuthResponse> signup(@Valid @RequestBody SignupRequest request) {
        return responseService.getSingleResult(authService.signup(request));
    }

    @PostMapping("/login")
    public SingleResult<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return responseService.getSingleResult(authService.login(request));
    }

    @PostMapping("/demo-login")
    public SingleResult<AuthResponse> demoLogin(@RequestParam(defaultValue = "guest") String type) {
        return responseService.getSingleResult(authService.demoLogin(type));
    }

    @GetMapping("/me")
    public SingleResult<AuthResponse.UserDto> me(@AuthenticationPrincipal UserEntity user) {
        return responseService.getSingleResult(AuthResponse.UserDto.from(user));
    }
}
