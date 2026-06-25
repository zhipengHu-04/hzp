package com.yyds.elmboot.controller;

import com.yyds.elmboot.config.JwtUtil;
import com.yyds.elmboot.entity.DeliveryAddress;
import com.yyds.elmboot.service.DeliveryAddressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/deliveryAddress")
public class DeliveryAddressController {

    @Autowired
    private DeliveryAddressService deliveryAddressService;

    @GetMapping("/listDeliveryAddressByUserId")
    public List<DeliveryAddress> listDeliveryAddressByUserId() {
        String userId = JwtUtil.getCurrentUserId();
        return deliveryAddressService.listDeliveryAddressByUserId(userId);
    }

    @GetMapping("/getDeliveryAddressById")
    public DeliveryAddress getDeliveryAddressById(@RequestParam Integer daId) {
        return deliveryAddressService.getDeliveryAddressById(daId);
    }

    @PostMapping("/saveDeliveryAddress")
    public int saveDeliveryAddress(@RequestBody DeliveryAddress da) {
        da.setUserId(JwtUtil.getCurrentUserId());
        return deliveryAddressService.saveDeliveryAddress(da);
    }

    @PostMapping("/updateDeliveryAddress")
    public int updateDeliveryAddress(@RequestBody DeliveryAddress da) {
        da.setUserId(JwtUtil.getCurrentUserId());
        return deliveryAddressService.updateDeliveryAddress(da);
    }

    @PostMapping("/removeDeliveryAddress")
    public int removeDeliveryAddress(@RequestParam Integer daId) {
        return deliveryAddressService.removeDeliveryAddress(daId);
    }
}
