package com.yyds.elmboot.service.impl;

import com.yyds.elmboot.entity.DeliveryAddress;
import com.yyds.elmboot.mapper.DeliveryAddressMapper;
import com.yyds.elmboot.service.DeliveryAddressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DeliveryAddressServiceImpl implements DeliveryAddressService {

    @Autowired
    private DeliveryAddressMapper deliveryAddressMapper;

    @Override
    public List<DeliveryAddress> listDeliveryAddressByUserId(String userId) {
        return deliveryAddressMapper.listDeliveryAddressByUserId(userId);
    }

    @Override
    public DeliveryAddress getDeliveryAddressById(Integer daId) {
        return deliveryAddressMapper.getDeliveryAddressById(daId);
    }

    @Override
    public int saveDeliveryAddress(DeliveryAddress da) {
        return deliveryAddressMapper.saveDeliveryAddress(da);
    }

    @Override
    public int updateDeliveryAddress(DeliveryAddress da) {
        return deliveryAddressMapper.updateDeliveryAddress(da);
    }

    @Override
    public int removeDeliveryAddress(Integer daId) {
        return deliveryAddressMapper.removeDeliveryAddress(daId);
    }
}
