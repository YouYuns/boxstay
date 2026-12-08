package com.boxstay.api.storage;

import com.boxstay.api.core.base.BaseController;
import com.boxstay.api.core.model.ListResult;
import com.boxstay.api.core.model.SingleResult;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
public class FileController extends BaseController {

    private final StorageService storageService;

    @PostMapping("/upload")
    public SingleResult<Map<String, String>> uploadSingle(@RequestParam("file") MultipartFile file) {
        String url = storageService.upload(file);
        return responseService.getSingleResult(Map.of("url", url));
    }

    @PostMapping("/upload-multi")
    public ListResult<String> uploadMulti(@RequestParam("files") List<MultipartFile> files) {
        List<String> urls = new ArrayList<>();
        for (MultipartFile file : files) {
            if (!file.isEmpty()) {
                urls.add(storageService.upload(file));
            }
        }
        return responseService.getListResult(urls);
    }
}
