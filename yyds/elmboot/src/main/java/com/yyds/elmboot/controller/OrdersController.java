package com.yyds.elmboot.controller;

import com.yyds.elmboot.config.JwtUtil;
import com.yyds.elmboot.entity.OrderDetailet;
import com.yyds.elmboot.entity.Orders;
import com.yyds.elmboot.service.OrderDetailetService;
import com.yyds.elmboot.service.OrdersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/orders")
public class OrdersController {

    @Autowired
    private OrdersService ordersService;
    @Autowired
    private OrderDetailetService orderDetailetService;

    @PostMapping("/createOrders")
    @Transactional
    public Orders createOrders(@RequestBody Map<String, Object> body) {
        String userId = JwtUtil.getCurrentUserId();

        Orders orders = new Orders();
        orders.setUserId(userId);
        orders.setBusinessId(Integer.valueOf(body.get("businessId").toString()));
        orders.setDaId(body.get("daId") != null ? Integer.valueOf(body.get("daId").toString()) : 0);
        orders.setOrderDate(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));
        orders.setOrderState(0);

        String paymentMethod = body.get("paymentMethod") != null ? body.get("paymentMethod").toString() : "alipay";

        List<Map<String, Object>> items = (List<Map<String, Object>>) body.get("items");
        BigDecimal total = BigDecimal.ZERO;
        List<OrderDetailet> details = new ArrayList<>();
        if (items != null) {
            for (Map<String, Object> item : items) {
                BigDecimal price = new BigDecimal(item.get("price").toString());
                int quantity = Integer.parseInt(item.get("count").toString());
                total = total.add(price.multiply(BigDecimal.valueOf(quantity)));

                OrderDetailet od = new OrderDetailet();
                od.setFoodId(Integer.valueOf(item.get("id").toString()));
                od.setQuantity(quantity);
                od.setFoodPrice(price);
                od.setFoodName(item.get("name").toString());
                od.setFoodImg(item.get("image") != null ? item.get("image").toString() : "");
                details.add(od);
            }
        }
        orders.setOrderTotal(total);

        ordersService.createOrders(orders);

        for (OrderDetailet od : details) {
            od.setOrderId(orders.getOrderId());
        }
        if (!details.isEmpty()) {
            orderDetailetService.saveOrderDetailetBatch(details);
        }

        return orders;
    }

    @GetMapping("/getOrdersById")
    public Orders getOrdersById(@RequestParam Integer orderId) {
        return ordersService.getOrdersById(orderId);
    }

    @GetMapping("/listOrdersByUserId")
    public List<Orders> listOrdersByUserId() {
        String userId = JwtUtil.getCurrentUserId();
        return ordersService.listOrdersByUserId(userId);
    }

    @GetMapping("/listOrderDetailetByOrderId")
    public List<OrderDetailet> listOrderDetailetByOrderId(@RequestParam Integer orderId) {
        return orderDetailetService.listOrderDetailetByOrderId(orderId);
    }

    @PostMapping("/payOrder")
    public int payOrder(@RequestParam Integer orderId) {
        return ordersService.updateOrderState(orderId, 1);
    }
}
