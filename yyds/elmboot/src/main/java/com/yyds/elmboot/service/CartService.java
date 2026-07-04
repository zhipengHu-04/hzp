package com.yyds.elmboot.service;

import com.yyds.elmboot.entity.Cart;
import java.util.List;

public interface CartService {
    List<Cart> listCart(String userId);
    List<Cart> listCartByBusinessId(String userId, Integer businessId);
    int saveCart(Cart cart);
    int updateCart(Integer cartId, Integer quantity);
    int removeCart(Integer cartId);
    int removeCartByUserId(String userId);
}
