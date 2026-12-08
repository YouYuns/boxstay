package com.boxstay.api.core.model;

import lombok.Getter;
import lombok.Setter;
import org.springframework.http.HttpStatus;

@Getter
@Setter
public class CommonResult {
    private boolean status;
    private int resultCode;
    private HttpStatus httpStatus;
    private String resultMsg;
}
