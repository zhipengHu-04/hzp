package com.yyds.elmboot.mapper;

import com.yyds.elmboot.entity.Cart;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface CartMapper {
    List<Cart> listCart(@Param("userId") String userId);
    List<Cart> listCartByBusinessId(@Param("userId") String userId, @Param("businessId") Integer businessId);
    int saveCart(Cart cart);
    int updateCart(@Param("cartId") Integer cartId, @Param("quantity") Integer quantity);
    int removeCart(@Param("cartId") Integer cartId);
    int removeCartByUserId(@Param("userId") String userId);
    Cart getCartById(@Param("cartId") Integer cartId);
}
