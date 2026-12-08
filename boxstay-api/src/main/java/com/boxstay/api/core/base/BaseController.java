package com.boxstay.api.core.base;

import org.springframework.beans.factory.annotation.Autowired;

public abstract class BaseController {
    @Autowired
    protected ResponseService responseService;
}
