package com.yyds.elmboot.service;

import com.yyds.elmboot.entity.Food;
import java.util.List;

public interface FoodService {
    List<Food> listFoodByBusinessId(Integer businessId);
}
