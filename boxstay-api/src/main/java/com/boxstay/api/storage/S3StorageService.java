package com.boxstay.api.storage;

import com.boxstay.api.core.exception.BusinessException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.DefaultCredentialsProvider;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.S3ClientBuilder;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.util.UUID;

@Service
@ConditionalOnProperty(name = "boxstay.storage.type", havingValue = "s3")
public class S3StorageService implements StorageService {

    private final S3Client s3Client;
    private final String bucket;
    private final String publicUrlPrefix;

    public S3StorageService(
            @Value("${boxstay.storage.s3.bucket}") String bucket,
            @Value("${boxstay.storage.s3.region:ap-northeast-2}") String region,
            @Value("${boxstay.storage.s3.access-key:}") String accessKey,
            @Value("${boxstay.storage.s3.secret-key:}") String secretKey,
            @Value("${boxstay.storage.s3.public-url-prefix:}") String publicUrlPrefix
    ) {
        this.bucket = bucket;
        this.publicUrlPrefix = StringUtils.hasText(publicUrlPrefix)
                ? publicUrlPrefix.replaceAll("/+$", "")
                : String.format("https://%s.s3.%s.amazonaws.com", bucket, region);

        S3ClientBuilder builder = S3Client.builder().region(Region.of(region));
        if (StringUtils.hasText(accessKey) && StringUtils.hasText(secretKey)) {
            builder.credentialsProvider(
                    StaticCredentialsProvider.create(AwsBasicCredentials.create(accessKey, secretKey))
            );
        } else {
            builder.credentialsProvider(DefaultCredentialsProvider.create());
        }
        this.s3Client = builder.build();
    }

    @Override
    public String upload(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BusinessException("업로드할 파일이 없습니다.");
        }
        String originalName = file.getOriginalFilename() != null ? file.getOriginalFilename() : "image.jpg";
        String ext = "";
        int dotIdx = originalName.lastIndexOf('.');
        if (dotIdx >= 0) {
            ext = originalName.substring(dotIdx).toLowerCase();
        }
        String key = "spaces/" + UUID.randomUUID() + ext;

        try {
            PutObjectRequest putReq = PutObjectRequest.builder()
                    .bucket(bucket)
                    .key(key)
                    .contentType(file.getContentType())
                    .build();
            s3Client.putObject(putReq, RequestBody.fromInputStream(file.getInputStream(), file.getSize()));
            return publicUrlPrefix + "/" + key;
        } catch (IOException e) {
            throw new BusinessException("S3 이미지 업로드 중 오류가 발생했습니다.");
        }
    }
}
