package com.yyds.elmboot.service.impl;

import com.yyds.elmboot.entity.OrderDetailet;
import com.yyds.elmboot.mapper.OrderDetailetMapper;
import com.yyds.elmboot.service.OrderDetailetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrderDetailetServiceImpl implements OrderDetailetService {

    @Autowired
    private OrderDetailetMapper orderDetailetMapper;

    @Override
    public int saveOrderDetailetBatch(List<OrderDetailet> list) {
        return orderDetailetMapper.saveOrderDetailetBatch(list);
    }

    @Override
    public List<OrderDetailet> listOrderDetailetByOrderId(Integer orderId) {
        return orderDetailetMapper.listOrderDetailetByOrderId(orderId);
    }
}
