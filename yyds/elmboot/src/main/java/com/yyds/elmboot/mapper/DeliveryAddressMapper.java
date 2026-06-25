package com.yyds.elmboot.mapper;

import com.yyds.elmboot.entity.DeliveryAddress;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface DeliveryAddressMapper {
    List<DeliveryAddress> listDeliveryAddressByUserId(@Param("userId") String userId);
    DeliveryAddress getDeliveryAddressById(@Param("daId") Integer daId);
    int saveDeliveryAddress(DeliveryAddress da);
    int updateDeliveryAddress(DeliveryAddress da);
    int removeDeliveryAddress(@Param("daId") Integer daId);
}
