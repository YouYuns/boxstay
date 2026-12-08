package com.boxstay.api.core.base;

import com.boxstay.api.core.model.CommonResult;
import com.boxstay.api.core.model.ListResult;
import com.boxstay.api.core.model.SingleResult;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * fse-platform-api의 ResponseService 패턴을 경량화하여 동일 구조로 유지
 */
@Service
public class ResponseService {

    public enum CommonResponse {
        SUCCESS(0, "Success"),
        FAIL(-1, "Fail");

        private final int code;
        private final String msg;

        CommonResponse(int code, String msg) {
            this.code = code;
            this.msg = msg;
        }

        public int getCode() {
            return code;
        }

        public String getMsg() {
            return msg;
        }
    }

    public <T> SingleResult<T> getSingleResult(T data) {
        SingleResult<T> result = new SingleResult<>();
        result.setResult(data);
        setSuccessResult(result);
        return result;
    }

    public <T> ListResult<T> getListResult(List<T> list) {
        ListResult<T> result = new ListResult<>();
        result.setList(list);
        setSuccessResult(result);
        return result;
    }

    public CommonResult getSuccessResult() {
        CommonResult result = new CommonResult();
        setSuccessResult(result);
        return result;
    }

    public CommonResult getFailResult(HttpStatus status, String message) {
        CommonResult result = new CommonResult();
        result.setStatus(false);
        result.setResultCode(CommonResponse.FAIL.getCode());
        result.setResultMsg(message != null ? message : CommonResponse.FAIL.getMsg());
        result.setHttpStatus(status);
        return result;
    }

    private void setSuccessResult(CommonResult result) {
        result.setStatus(true);
        result.setResultCode(CommonResponse.SUCCESS.getCode());
        result.setResultMsg(CommonResponse.SUCCESS.getMsg());
        result.setHttpStatus(HttpStatus.OK);
    }
}
