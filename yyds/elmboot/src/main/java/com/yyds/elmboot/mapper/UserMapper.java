package com.yyds.elmboot.mapper;

import com.yyds.elmboot.entity.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface UserMapper {
    User getUserById(@Param("userId") String userId);
    User getUserByIdByPass(@Param("userId") String userId, @Param("password") String password);
    int saveUser(User user);
    int updateUser(User user);
}
