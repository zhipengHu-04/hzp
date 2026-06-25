package com.yyds.elmboot.controller;

import com.yyds.elmboot.config.JwtUtil;
import com.yyds.elmboot.entity.Cart;
import com.yyds.elmboot.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @GetMapping("/listCart")
    public List<Cart> listCart() {
        return cartService.listCart(JwtUtil.getCurrentUserId());
    }

    @GetMapping("/listCartByBusinessId")
    public List<Cart> listCartByBusinessId(@RequestParam Integer businessId) {
        return cartService.listCartByBusinessId(JwtUtil.getCurrentUserId(), businessId);
    }

    @PostMapping("/saveCart")
    public int saveCart(@RequestBody Cart cart) {
        cart.setUserId(JwtUtil.getCurrentUserId());
        return cartService.saveCart(cart);
    }

    @PostMapping("/updateCart")
    public int updateCart(@RequestParam Integer cartId, @RequestParam Integer quantity) {
        return cartService.updateCart(cartId, quantity);
    }

    @PostMapping("/removeCart")
    public int removeCart(@RequestParam Integer cartId) {
        return cartService.removeCart(cartId);
    }

    @PostMapping("/removeCartByUserId")
    public int removeCartByUserId() {
        return cartService.removeCartByUserId(JwtUtil.getCurrentUserId());
    }
}
