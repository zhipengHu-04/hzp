package com.yyds.elmboot.service.impl;

import com.yyds.elmboot.entity.User;
import com.yyds.elmboot.mapper.UserMapper;
import com.yyds.elmboot.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserMapper userMapper;

    @Override
    public User getUserById(String userId) {
        return userMapper.getUserById(userId);
    }

    @Override
    public User getUserByIdByPass(String userId, String password) {
        return userMapper.getUserByIdByPass(userId, password);
    }

    @Override
    public int saveUser(User user) {
        user.setPassword(BCrypt.hashpw(user.getPassword(), BCrypt.gensalt()));
        return userMapper.saveUser(user);
    }

    @Override
    public int updateUser(User user) {
        return userMapper.updateUser(user);
    }

    @Override
    public User login(String userId, String password) {
        User user = userMapper.getUserById(userId);
        if (user == null) return null;

        String storedPw = user.getPassword();
        boolean match;

        if (storedPw.startsWith("$2")) {
            match = BCrypt.checkpw(password, storedPw);
        } else {
            match = storedPw.equals(password);
            if (match) {
                user.setPassword(BCrypt.hashpw(password, BCrypt.gensalt()));
                userMapper.updateUser(user);
            }
        }

        return match ? user : null;
    }
}
