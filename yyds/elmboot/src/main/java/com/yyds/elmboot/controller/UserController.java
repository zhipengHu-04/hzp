package com.yyds.elmboot.controller;

import com.yyds.elmboot.config.JwtUtil;
import com.yyds.elmboot.entity.User;
import com.yyds.elmboot.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/getUserById")
    public User getUserById(@RequestParam String userId) {
        return userService.getUserById(userId);
    }

    @GetMapping("/getUserByIdByPass")
    public User getUserByIdByPass(@RequestParam String userId, @RequestParam String password) {
        return userService.getUserByIdByPass(userId, password);
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> payload) {
        String userId = payload.get("userId");
        String password = payload.get("password");
        User user = userService.login(userId, password);
        if (user == null) {
            throw new RuntimeException("用户名或密码错误");
        }
        String token = JwtUtil.generateToken(userId);
        user.setPassword(null);
        Map<String, Object> result = new HashMap<>();
        result.put("token", token);
        result.put("user", user);
        return result;
    }

    @PostMapping("/saveUser")
    public Map<String, Object> saveUser(@RequestBody User user) {
        userService.saveUser(user);
        User saved = userService.getUserById(user.getUserId());
        saved.setPassword(null);
        String token = JwtUtil.generateToken(user.getUserId());
        Map<String, Object> result = new HashMap<>();
        result.put("token", token);
        result.put("user", saved);
        return result;
    }

    @PostMapping("/updateUser")
    public User updateUser(@RequestBody Map<String, Object> body) {
        String userId = JwtUtil.getCurrentUserId();
        User existing = userService.getUserById(userId);

        if (body.containsKey("userName")) existing.setUserName((String) body.get("userName"));
        if (body.containsKey("userSex") && body.get("userSex") != null)
            existing.setUserSex(Integer.valueOf(body.get("userSex").toString()));
        if (body.containsKey("userImg")) existing.setUserImg((String) body.get("userImg"));

        String oldPassword = (String) body.get("oldPassword");
        String newPassword = (String) body.get("password");
        if (oldPassword != null && !oldPassword.isEmpty() && newPassword != null && !newPassword.isEmpty()) {
            String storedPw = existing.getPassword();
            boolean oldMatch;
            if (storedPw.startsWith("$2")) {
                oldMatch = BCrypt.checkpw(oldPassword, storedPw);
            } else {
                oldMatch = storedPw.equals(oldPassword);
            }
            if (!oldMatch) {
                throw new RuntimeException("当前密码错误");
            }
            existing.setPassword(BCrypt.hashpw(newPassword, BCrypt.gensalt()));
        }

        userService.updateUser(existing);
        existing.setPassword(null);
        return existing;
    }
}
