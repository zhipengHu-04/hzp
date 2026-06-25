package com.yyds.elmboot.mapper;

import com.yyds.elmboot.entity.Business;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface BusinessMapper {
    List<Business> listBusinessByOrderTypeId(@Param("orderTypeId") Integer orderTypeId);
    Business getBusinessById(@Param("businessId") Integer businessId);
}
