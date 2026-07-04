package com.yyds.elmboot;

import com.yyds.elmboot.entity.User;
import com.yyds.elmboot.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class UserServiceTest {

    @Autowired
    private UserService userService;

    @Test
    public void testGetUserById() {
        User user = userService.getUserById("13800138000");
        assertNotNull(user);
        assertEquals("张三", user.getUserName());
    }

    @Test
    public void testGetUserByIdByPass() {
        User user = userService.getUserByIdByPass("13800138000", "123456");
        assertNotNull(user);
        assertEquals("张三", user.getUserName());
    }

    @Test
    public void testGetUserByIdByPassFail() {
        User user = userService.getUserByIdByPass("13800138000", "wrong");
        assertNull(user);
    }

    @Test
    public void testSaveUser() {
        User user = new User();
        user.setUserId("13999999999");
        user.setPassword("123456");
        user.setUserName("测试用户");
        user.setUserSex(0);
        int result = userService.saveUser(user);
        assertEquals(1, result);
    }
}
