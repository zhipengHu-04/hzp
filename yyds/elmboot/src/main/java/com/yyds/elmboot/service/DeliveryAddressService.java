package com.yyds.elmboot.service;

import com.yyds.elmboot.entity.DeliveryAddress;
import java.util.List;

public interface DeliveryAddressService {
    List<DeliveryAddress> listDeliveryAddressByUserId(String userId);
    DeliveryAddress getDeliveryAddressById(Integer daId);
    int saveDeliveryAddress(DeliveryAddress da);
    int updateDeliveryAddress(DeliveryAddress da);
    int removeDeliveryAddress(Integer daId);
}
