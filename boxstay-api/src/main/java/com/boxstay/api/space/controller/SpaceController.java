package com.boxstay.api.space.controller;

import com.boxstay.api.auth.entity.UserEntity;
import com.boxstay.api.core.base.BaseController;
import com.boxstay.api.core.model.CommonResult;
import com.boxstay.api.core.model.ListResult;
import com.boxstay.api.core.model.SingleResult;
import com.boxstay.api.space.model.SpaceCreateRequest;
import com.boxstay.api.space.model.SpaceDto;
import com.boxstay.api.space.service.SpaceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/spaces")
@RequiredArgsConstructor
public class SpaceController extends BaseController {

    private final SpaceService spaceService;

    @GetMapping
    public ListResult<SpaceDto> getSpaces(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String boxSize,
            @RequestParam(required = false) Integer minBoxes
    ) {
        return responseService.getListResult(spaceService.searchSpaces(keyword, category, boxSize, minBoxes));
    }

    @GetMapping("/{id}")
    public SingleResult<SpaceDto> getSpace(@PathVariable Long id) {
        return responseService.getSingleResult(spaceService.getSpace(id));
    }

    @GetMapping("/my")
    public ListResult<SpaceDto> getMySpaces(@AuthenticationPrincipal UserEntity user) {
        return responseService.getListResult(spaceService.getMySpaces(user));
    }

    @PostMapping
    public SingleResult<SpaceDto> createSpace(
            @AuthenticationPrincipal UserEntity user,
            @Valid @RequestBody SpaceCreateRequest request
    ) {
        return responseService.getSingleResult(spaceService.createSpace(user, request));
    }

    @DeleteMapping("/{id}")
    public CommonResult deleteSpace(
            @AuthenticationPrincipal UserEntity user,
            @PathVariable Long id
    ) {
        spaceService.deleteSpace(user, id);
        return responseService.getSuccessResult();
    }
}
