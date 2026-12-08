package com.boxstay.api.auth.model;

import com.boxstay.api.auth.entity.UserEntity;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class AuthResponse {
    private String accessToken;
    private UserDto user;

    @Getter
    @Builder
    public static class UserDto {
        private Long id;
        private String email;
        private String name;
        private String phone;
        private String role;
        private String avatarUrl;

        public static UserDto from(UserEntity entity) {
            return UserDto.builder()
                    .id(entity.getId())
                    .email(entity.getEmail())
                    .name(entity.getName())
                    .phone(entity.getPhone())
                    .role(entity.getRole())
                    .avatarUrl(entity.getAvatarUrl())
                    .build();
        }
    }
}
