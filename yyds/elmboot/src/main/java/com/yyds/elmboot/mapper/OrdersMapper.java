package com.yyds.elmboot.mapper;

import com.yyds.elmboot.entity.Orders;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface OrdersMapper {
    int createOrders(Orders orders);
    Orders getOrdersById(@Param("orderId") Integer orderId);
    List<Orders> listOrdersByUserId(@Param("userId") String userId);
    int updateOrderState(@Param("orderId") Integer orderId, @Param("orderState") Integer orderState);
}
