package com.yyds.elmboot.service;

import com.yyds.elmboot.entity.User;

public interface UserService {
    User getUserById(String userId);
    User getUserByIdByPass(String userId, String password);
    int saveUser(User user);
    int updateUser(User user);
    User login(String userId, String password);
}
