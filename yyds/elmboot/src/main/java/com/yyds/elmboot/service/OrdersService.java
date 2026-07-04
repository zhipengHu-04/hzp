package com.yyds.elmboot.service;

import com.yyds.elmboot.entity.Orders;
import java.util.List;

public interface OrdersService {
    int createOrders(Orders orders);
    Orders getOrdersById(Integer orderId);
    List<Orders> listOrdersByUserId(String userId);
    int updateOrderState(Integer orderId, Integer orderState);
}
