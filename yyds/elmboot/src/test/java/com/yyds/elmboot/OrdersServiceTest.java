package com.yyds.elmboot;

import com.yyds.elmboot.entity.Orders;
import com.yyds.elmboot.service.OrdersService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import java.math.BigDecimal;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class OrdersServiceTest {

    @Autowired
    private OrdersService ordersService;

    @Test
    public void testCreateOrders() {
        Orders orders = new Orders();
        orders.setUserId("13800138000");
        orders.setBusinessId(1);
        orders.setOrderTotal(new BigDecimal("42.5"));
        orders.setDaId(1);
        orders.setOrderState(0);

        int result = ordersService.createOrders(orders);
        assertEquals(1, result);
        assertNotNull(orders.getOrderId());
    }

    @Test
    public void testListOrdersByUserId() {
        List<Orders> list = ordersService.listOrdersByUserId("13800138000");
        assertNotNull(list);
        assertTrue(list.size() >= 1);
    }

    @Test
    public void testUpdateOrderState() {
        List<Orders> list = ordersService.listOrdersByUserId("13800138000");
        if (!list.isEmpty()) {
            Orders order = list.get(0);
            int result = ordersService.updateOrderState(order.getOrderId(), 1);
            assertEquals(1, result);
        }
    }
}
