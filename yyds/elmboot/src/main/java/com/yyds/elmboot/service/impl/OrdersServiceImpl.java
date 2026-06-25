package com.yyds.elmboot.service.impl;

import com.yyds.elmboot.entity.Orders;
import com.yyds.elmboot.mapper.OrdersMapper;
import com.yyds.elmboot.service.OrdersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrdersServiceImpl implements OrdersService {

    @Autowired
    private OrdersMapper ordersMapper;

    @Override
    public int createOrders(Orders orders) {
        return ordersMapper.createOrders(orders);
    }

    @Override
    public Orders getOrdersById(Integer orderId) {
        return ordersMapper.getOrdersById(orderId);
    }

    @Override
    public List<Orders> listOrdersByUserId(String userId) {
        return ordersMapper.listOrdersByUserId(userId);
    }

    @Override
    public int updateOrderState(Integer orderId, Integer orderState) {
        return ordersMapper.updateOrderState(orderId, orderState);
    }
}
