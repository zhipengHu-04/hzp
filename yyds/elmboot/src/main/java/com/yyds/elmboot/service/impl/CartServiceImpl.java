package com.yyds.elmboot.service.impl;

import com.yyds.elmboot.entity.Cart;
import com.yyds.elmboot.mapper.CartMapper;
import com.yyds.elmboot.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartMapper cartMapper;

    @Override
    public List<Cart> listCart(String userId) {
        return cartMapper.listCart(userId);
    }

    @Override
    public List<Cart> listCartByBusinessId(String userId, Integer businessId) {
        return cartMapper.listCartByBusinessId(userId, businessId);
    }

    @Override
    public int saveCart(Cart cart) {
        return cartMapper.saveCart(cart);
    }

    @Override
    public int updateCart(Integer cartId, Integer quantity) {
        return cartMapper.updateCart(cartId, quantity);
    }

    @Override
    public int removeCart(Integer cartId) {
        return cartMapper.removeCart(cartId);
    }

    @Override
    public int removeCartByUserId(String userId) {
        return cartMapper.removeCartByUserId(userId);
    }
}
