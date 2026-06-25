package com.yyds.elmboot.mapper;

import com.yyds.elmboot.entity.OrderDetailet;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface OrderDetailetMapper {
    int saveOrderDetailetBatch(List<OrderDetailet> list);
    List<OrderDetailet> listOrderDetailetByOrderId(@Param("orderId") Integer orderId);
}
