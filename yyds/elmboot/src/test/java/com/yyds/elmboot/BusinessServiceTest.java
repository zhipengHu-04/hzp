package com.yyds.elmboot;

import com.yyds.elmboot.entity.Business;
import com.yyds.elmboot.service.BusinessService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class BusinessServiceTest {

    @Autowired
    private BusinessService businessService;

    @Test
    public void testListBusinessByOrderTypeId() {
        List<Business> list = businessService.listBusinessByOrderTypeId(1);
        assertNotNull(list);
        assertTrue(list.size() >= 2);
    }

    @Test
    public void testGetBusinessById() {
        Business business = businessService.getBusinessById(1);
        assertNotNull(business);
        assertEquals("肯德基（市中心店）", business.getBusinessName());
    }
}
