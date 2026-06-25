package com.yyds.elmboot.service;

import com.yyds.elmboot.entity.OrderDetailet;
import java.util.List;

public interface OrderDetailetService {
    int saveOrderDetailetBatch(List<OrderDetailet> list);
    List<OrderDetailet> listOrderDetailetByOrderId(Integer orderId);
}
