package com.yyds.elmboot.controller;

import com.yyds.elmboot.entity.Business;
import com.yyds.elmboot.service.BusinessService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/business")
public class BusinessController {

    @Autowired
    private BusinessService businessService;

    @GetMapping("/listBusinessByOrderTypeId")
    public List<Business> listBusinessByOrderTypeId(@RequestParam Integer orderTypeId) {
        return businessService.listBusinessByOrderTypeId(orderTypeId);
    }

    @GetMapping("/getBusinessById")
    public Business getBusinessById(@RequestParam Integer businessId) {
        return businessService.getBusinessById(businessId);
    }
}
