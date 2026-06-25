package com.yyds.elmboot;

import com.yyds.elmboot.entity.Food;
import com.yyds.elmboot.service.FoodService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class FoodServiceTest {

    @Autowired
    private FoodService foodService;

    @Test
    public void testListFoodByBusinessId() {
        List<Food> list = foodService.listFoodByBusinessId(1);
        assertNotNull(list);
        assertTrue(list.size() >= 3);
    }
}
