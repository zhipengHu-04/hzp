-- =====================================
-- 移动点餐系统 数据库初始化脚本
-- 数据库: elm
-- 编码: UTF-8
-- =====================================

CREATE DATABASE IF NOT EXISTS elm CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE elm;

-- 1. 用户表
CREATE TABLE IF NOT EXISTS user (
    userId VARCHAR(20) PRIMARY KEY COMMENT '用户编号，手机号',
    password VARCHAR(60) NOT NULL COMMENT '密码',
    userName VARCHAR(30) NOT NULL COMMENT '用户名称',
    userSex INT NOT NULL DEFAULT 0 COMMENT '用户性别：0-男 1-女',
    userImg MEDIUMTEXT COMMENT '用户头像，base64编码',
    delTag INT NOT NULL DEFAULT 1 COMMENT '删除标记：0-删除 1-正常'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 2. 商家表
CREATE TABLE IF NOT EXISTS business (
    businessId INT AUTO_INCREMENT PRIMARY KEY COMMENT '商家编号',
    businessName VARCHAR(50) NOT NULL COMMENT '商家名称',
    businessAddress VARCHAR(100) NOT NULL COMMENT '商家地址',
    businessExplain VARCHAR(200) NOT NULL COMMENT '商家介绍',
    businessImg MEDIUMTEXT COMMENT '商家图片，base64编码',
    orderTypeId INT NOT NULL COMMENT '点餐分类编号',
    starPrice DECIMAL(5,1) NOT NULL COMMENT '起送费',
    deliveryPrice DECIMAL(5,1) NOT NULL COMMENT '配送费',
    remarks VARCHAR(200) COMMENT '备注',
    delTag INT NOT NULL DEFAULT 1 COMMENT '删除标记：0-删除 1-正常'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商家表';

-- 3. 食品表
CREATE TABLE IF NOT EXISTS food (
    foodId INT AUTO_INCREMENT PRIMARY KEY COMMENT '食品编号',
    foodName VARCHAR(50) NOT NULL COMMENT '食品名称',
    foodExplain VARCHAR(200) NOT NULL COMMENT '食品介绍',
    foodImg MEDIUMTEXT COMMENT '食品图片，base64编码',
    foodPrice DECIMAL(5,1) NOT NULL COMMENT '食品价格',
    businessId INT NOT NULL COMMENT '所属商家编号',
    remarks VARCHAR(200) COMMENT '备注',
    delTag INT NOT NULL DEFAULT 1 COMMENT '删除标记：0-删除 1-正常',
    FOREIGN KEY (businessId) REFERENCES business(businessId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='食品表';

-- 4. 购物车表
CREATE TABLE IF NOT EXISTS cart (
    cartId INT AUTO_INCREMENT PRIMARY KEY COMMENT '购物车编号',
    foodId INT NOT NULL COMMENT '食品编号',
    businessId INT NOT NULL COMMENT '商家编号',
    userId VARCHAR(20) NOT NULL COMMENT '用户编号',
    quantity INT NOT NULL DEFAULT 1 COMMENT '数量',
    foodName VARCHAR(50) NOT NULL DEFAULT '' COMMENT '食品名称快照',
    foodPrice DECIMAL(5,1) NOT NULL DEFAULT 0.0 COMMENT '食品价格快照',
    foodImg MEDIUMTEXT COMMENT '食品图片快照',
    businessName VARCHAR(50) NOT NULL DEFAULT '' COMMENT '商家名称快照',
    FOREIGN KEY (foodId) REFERENCES food(foodId),
    FOREIGN KEY (businessId) REFERENCES business(businessId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='购物车表';

-- 5. 送货地址表
CREATE TABLE IF NOT EXISTS deliveryaddress (
    daId INT AUTO_INCREMENT PRIMARY KEY COMMENT '送货地址编号',
    contactName VARCHAR(20) NOT NULL COMMENT '联系人姓名',
    contactSex INT NOT NULL DEFAULT 0 COMMENT '联系人性别：0-先生 1-女士',
    contactTel VARCHAR(20) NOT NULL COMMENT '联系人电话',
    address VARCHAR(100) NOT NULL COMMENT '送货地址',
    userId VARCHAR(20) NOT NULL COMMENT '所属用户编号',
    FOREIGN KEY (userId) REFERENCES user(userId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='送货地址表';

-- 6. 订单表
CREATE TABLE IF NOT EXISTS orders (
    orderId INT AUTO_INCREMENT PRIMARY KEY COMMENT '订单编号',
    userId VARCHAR(20) NOT NULL COMMENT '用户编号',
    businessId INT NOT NULL COMMENT '商家编号',
    orderDate VARCHAR(20) NOT NULL COMMENT '订购日期',
    orderTotal DECIMAL(6,1) NOT NULL COMMENT '订单总价',
    daId INT NOT NULL COMMENT '送货地址编号',
    orderState INT NOT NULL DEFAULT 0 COMMENT '订单状态：0-未支付 1-已支付 2-已接单 3-配送中 4-已完成',
    FOREIGN KEY (userId) REFERENCES user(userId),
    FOREIGN KEY (businessId) REFERENCES business(businessId),
    FOREIGN KEY (daId) REFERENCES deliveryaddress(daId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';

-- 7. 订单明细表
CREATE TABLE IF NOT EXISTS orderdetailet (
    odId INT AUTO_INCREMENT PRIMARY KEY COMMENT '订单明细编号',
    orderId INT NOT NULL COMMENT '订单编号',
    foodId INT NOT NULL COMMENT '食品编号',
    quantity INT NOT NULL DEFAULT 1 COMMENT '数量',
    foodPrice DECIMAL(5,1) NOT NULL COMMENT '下单时价格',
    foodName VARCHAR(50) NOT NULL COMMENT '下单时食品名称',
    foodImg MEDIUMTEXT COMMENT '下单时食品图片',
    FOREIGN KEY (orderId) REFERENCES orders(orderId),
    FOREIGN KEY (foodId) REFERENCES food(foodId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单明细表';

-- =====================================
-- 演示数据
-- =====================================

-- 用户
INSERT INTO user (userId, password, userName, userSex, delTag) VALUES
('13800138000', '123456', '张三', 0, 1),
('13800138001', '123456', '李四', 1, 1);

-- 商家（分类：1-美食 2-快餐 3-饮品 4-甜品 5-夜宵）
INSERT INTO business (businessName, businessAddress, businessExplain, orderTypeId, starPrice, deliveryPrice, remarks, delTag) VALUES
('肯德基（市中心店）', '市中心广场1号', '全球知名快餐连锁，汉堡薯条炸鸡', 2, 20.0, 5.0, '24小时营业', 1),
('麦当劳（商业街店）', '商业街2号', '我就喜欢！经典汉堡和薯条', 2, 15.0, 3.0, '早餐供应', 1),
('兰州拉面（美食街店）', '美食街3号', '正宗兰州牛肉拉面，手工现拉', 1, 0.0, 0.0, '免配送费', 1),
('喜茶（购物中心店）', '购物中心B1', '灵感之茶，芝士茗茶', 3, 0.0, 2.0, '新品上市', 1),
('海底捞火锅（大学城店）', '大学城美食广场5号', '服务至上，体验极致火锅', 1, 50.0, 0.0, '深夜营业', 1);

-- 食品（肯德基 businessId=1）
INSERT INTO food (foodName, foodExplain, foodPrice, businessId, remarks, delTag) VALUES
('香辣鸡腿堡', '经典香辣，酥脆多汁', 19.0, 1, '热销推荐', 1),
('吮指原味鸡', '外酥里嫩，经典招牌', 12.5, 1, '热销推荐', 1),
('薯条（中）', '金黄酥脆，现炸现卖', 11.0, 1, '热销推荐', 1),
('巨无霸', '双层牛肉，经典美味', 24.0, 1, '汉堡系列', 1),
('可乐（中）', '冰爽畅快', 9.0, 1, '饮品', 1);

-- 食品（麦当劳 businessId=2）
INSERT INTO food (foodName, foodExplain, foodPrice, businessId, remarks, delTag) VALUES
('麦辣鸡腿堡', '辣味十足，酥脆可口', 18.0, 2, '热销推荐', 1),
('麦乐鸡（5块）', '外酥里嫩，蘸酱更美味', 12.0, 2, '热销推荐', 1),
('甜筒冰淇淋', '奶香浓郁，甜蜜清凉', 4.0, 2, '甜品', 1),
('板烧鸡腿堡', '铁板现烤，鲜嫩多汁', 20.0, 2, '汉堡系列', 1),
('麦旋风', '奥利奥碎+冰淇淋', 13.0, 2, '甜品', 1);

-- 食品（兰州拉面 businessId=3）
INSERT INTO food (foodName, foodExplain, foodPrice, businessId, remarks, delTag) VALUES
('牛肉拉面', '清汤牛肉，手工拉面', 15.0, 3, '招牌必点', 1),
('羊肉泡馍', '西北风味，汤浓肉烂', 28.0, 3, '特色推荐', 1),
('凉拌黄瓜', '清爽解腻', 8.0, 3, '小菜', 1),
('肉夹馍', '酥脆饼皮，腊汁肉', 12.0, 3, '特色小吃', 1),
('酸梅汤', '自制酸梅汤', 6.0, 3, '饮品', 1);

-- 食品（喜茶 businessId=4）
INSERT INTO food (foodName, foodExplain, foodPrice, businessId, remarks, delTag) VALUES
('多肉葡萄', '鲜葡萄+芝士奶盖', 28.0, 4, '招牌必点', 1),
('满杯红柚', '西柚果粒，清爽甘甜', 25.0, 4, '热销推荐', 1),
('芋泥波波牛乳', '芋泥+波波，口感丰富', 22.0, 4, '人气推荐', 1),
('生打椰椰奶冻', '椰香浓郁，奶冻滑嫩', 26.0, 4, '新品上市', 1),
('美式咖啡', '醇香提神', 18.0, 4, '咖啡系列', 1);

-- 食品（海底捞 businessId=5）
INSERT INTO food (foodName, foodExplain, foodPrice, businessId, remarks, delTag) VALUES
('招牌虾滑', '手工制作，Q弹鲜美', 38.0, 5, '必点招牌', 1),
('毛肚', '七上八下，脆嫩爽口', 48.0, 5, '经典火锅', 1),
('嫩牛肉', '精选牛肉，滑嫩鲜香', 42.0, 5, '热销推荐', 1),
('红糖糍粑', '外酥里糯，甜蜜收尾', 22.0, 5, '小吃', 1),
('番茄锅底', '浓郁番茄，酸甜开胃', 35.0, 5, '锅底', 1);

-- 送货地址
INSERT INTO deliveryaddress (contactName, contactSex, contactTel, address, userId) VALUES
('张三', 0, '13800138000', '某某大学1号楼301室', '13800138000'),
('张三', 0, '13800138000', '学校东门取餐点', '13800138000'),
('李四', 1, '13800138001', '某某大学2号楼405室', '13800138001');

-- 演示订单
INSERT INTO orders (userId, businessId, orderDate, orderTotal, daId, orderState) VALUES
('13800138000', 1, '2026-06-24 12:30:00', 42.5, 1, 1);

-- 演示订单明细
INSERT INTO orderdetailet (orderId, foodId, quantity, foodPrice, foodName) VALUES
(1, 1, 2, 19.0, '香辣鸡腿堡'),
(1, 2, 1, 12.5, '吮指原味鸡'),
(1, 3, 1, 11.0, '薯条（中）');

-- 购物车演示数据
INSERT INTO cart (foodId, businessId, userId, quantity, foodName, foodPrice, businessName) VALUES
(1, 1, '13800138000', 2, '香辣鸡腿堡', 19.0, '肯德基（市中心店）'),
(2, 1, '13800138000', 1, '吮指原味鸡', 12.5, '肯德基（市中心店）'),
(3, 1, '13800138000', 1, '薯条（中）', 11.0, '肯德基（市中心店）');
