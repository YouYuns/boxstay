package com.boxstay.api.storage;

import com.boxstay.api.core.exception.BusinessException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
@ConditionalOnProperty(name = "boxstay.storage.type", havingValue = "local", matchIfMissing = true)
public class LocalStorageService implements StorageService {

    private final Path uploadRoot;
    private final String publicBaseUrl;

    public LocalStorageService(
            @Value("${boxstay.storage.local-dir:./uploads}") String localDir,
            @Value("${boxstay.storage.public-base-url:}") String publicBaseUrl
    ) {
        this.uploadRoot = Paths.get(localDir).toAbsolutePath().normalize();
        this.publicBaseUrl = publicBaseUrl != null ? publicBaseUrl.replaceAll("/+$", "") : "";
        try {
            Files.createDirectories(this.uploadRoot);
        } catch (IOException e) {
            throw new IllegalStateException("업로드 디렉토리를 생성할 수 없습니다.", e);
        }
    }

    @Override
    public String upload(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BusinessException("업로드할 파일이 없습니다.");
        }
        String originalName = StringUtils.cleanPath(file.getOriginalFilename() != null ? file.getOriginalFilename() : "image.jpg");
        String ext = "";
        int dotIdx = originalName.lastIndexOf('.');
        if (dotIdx >= 0) {
            ext = originalName.substring(dotIdx).toLowerCase();
        }
        String savedName = UUID.randomUUID() + ext;
        Path target = uploadRoot.resolve(savedName).normalize();
        if (!target.startsWith(uploadRoot)) {
            throw new BusinessException("잘못된 파일 경로입니다.");
        }
        try {
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
            return publicBaseUrl + "/uploads/" + savedName;
        } catch (IOException e) {
            throw new BusinessException("파일 저장 중 오류가 발생했습니다.");
        }
    }
}
