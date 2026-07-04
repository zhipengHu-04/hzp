package com.yyds.elmboot.mapper;

import com.yyds.elmboot.entity.Food;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface FoodMapper {
    List<Food> listFoodByBusinessId(@Param("businessId") Integer businessId);
    Food getFoodById(@Param("foodId") Integer foodId);
}
