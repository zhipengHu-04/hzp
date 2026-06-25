package com.yyds.elmboot;

import com.yyds.elmboot.entity.Cart;
import com.yyds.elmboot.service.CartService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class CartServiceTest {

    @Autowired
    private CartService cartService;

    @Test
    public void testListCart() {
        List<Cart> list = cartService.listCart("13800138000");
        assertNotNull(list);
    }

    @Test
    public void testCartCrud() {
        Cart cart = new Cart();
        cart.setFoodId(1);
        cart.setBusinessId(1);
        cart.setUserId("13800138000");
        cart.setQuantity(2);

        int saveResult = cartService.saveCart(cart);
        assertEquals(1, saveResult);
        assertNotNull(cart.getCartId());

        int updateResult = cartService.updateCart(cart.getCartId(), 5);
        assertEquals(1, updateResult);

        int removeResult = cartService.removeCart(cart.getCartId());
        assertEquals(1, removeResult);
    }
}
