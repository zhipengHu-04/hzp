package com.yyds.elmboot;

import com.yyds.elmboot.entity.DeliveryAddress;
import com.yyds.elmboot.service.DeliveryAddressService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class DeliveryAddressServiceTest {

    @Autowired
    private DeliveryAddressService deliveryAddressService;

    @Test
    public void testListDeliveryAddressByUserId() {
        List<DeliveryAddress> list = deliveryAddressService.listDeliveryAddressByUserId("13800138000");
        assertNotNull(list);
        assertTrue(list.size() >= 1);
    }

    @Test
    public void testAddressCrud() {
        DeliveryAddress da = new DeliveryAddress();
        da.setContactName("测试联系人");
        da.setContactSex(0);
        da.setContactTel("13800000000");
        da.setAddress("测试地址");
        da.setUserId("13800138000");

        int saveResult = deliveryAddressService.saveDeliveryAddress(da);
        assertEquals(1, saveResult);
        assertNotNull(da.getDaId());

        da.setContactName("修改后");
        int updateResult = deliveryAddressService.updateDeliveryAddress(da);
        assertEquals(1, updateResult);

        DeliveryAddress fetched = deliveryAddressService.getDeliveryAddressById(da.getDaId());
        assertEquals("修改后", fetched.getContactName());

        int removeResult = deliveryAddressService.removeDeliveryAddress(da.getDaId());
        assertEquals(1, removeResult);
    }
}
