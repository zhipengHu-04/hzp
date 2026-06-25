# 移动点餐系统 - 后端项目 (elmboot)

## 项目信息

| 项目 | 内容 |
|------|------|
| 项目名称 | 移动点餐系统（饿了么仿版）SpringBoot 后端 |
| 课程 | Java2 程序设计 |
| 小组 | yyds |
| 技术栈 | SpringBoot 2.7 + MyBatis + MySQL 5.7/8.0 |

## 技术栈

- **Spring Boot 2.7.18**
- **MyBatis Spring Boot Starter 2.3.2**
- **MySQL Connector 8.0.33**
- **Maven 3.x**
- **JDK 8+**

## 项目结构

```
elmboot/
├── pom.xml                                 # Maven 构建配置
├── sql/
│   └── init.sql                            # 数据库初始化脚本（含演示数据）
└── src/
    ├── main/
    │   ├── java/com/yyds/elmboot/
    │   │   ├── ElmbootApplication.java     # 启动类
    │   │   ├── config/
    │   │   │   ├── CorsConfig.java         # 跨域配置
    │   │   │   ├── GlobalExceptionHandler.java  # 全局异常处理
    │   │   │   └── TransactionConfig.java       # 事务配置
    │   │   ├── controller/                 # 控制器层（6个）
    │   │   │   ├── UserController.java
    │   │   │   ├── BusinessController.java
    │   │   │   ├── FoodController.java
    │   │   │   ├── CartController.java
    │   │   │   ├── DeliveryAddressController.java
    │   │   │   └── OrdersController.java
    │   │   ├── entity/                     # 实体类（7个）
    │   │   │   ├── User.java
    │   │   │   ├── Business.java
    │   │   │   ├── Food.java
    │   │   │   ├── Cart.java
    │   │   │   ├── DeliveryAddress.java
    │   │   │   ├── Orders.java
    │   │   │   └── OrderDetailet.java
    │   │   ├── mapper/                     # Mapper 接口（7个）
    │   │   ├── service/                    # 服务层
    │   │   │   ├── impl/                   # 实现类
    │   │   └── util/                       # 工具类
    │   └── resources/
    │       ├── application.properties      # 应用配置
    │       └── mapper/                     # MyBatis XML（7个）
    └── test/                               # 单元测试（6个）
```

## API 接口清单

| 模块 | 接口 | 方法 | 路径 |
|------|------|------|------|
| **用户** | 登录验证 | GET | `/user/getUserByIdByPass` |
| | 查询用户 | GET | `/user/getUserById` |
| | 用户注册 | POST | `/user/saveUser` |
| **商家** | 分类查询 | GET | `/business/listBusinessByOrderTypeId` |
| | 商家详情 | GET | `/business/getBusinessById` |
| **食品** | 商家食品列表 | GET | `/food/listFoodByBusinessId` |
| **购物车** | 查询购物车 | GET | `/cart/listCart` |
| | 按商家查询 | GET | `/cart/listCartByBusinessId` |
| | 添加商品 | POST | `/cart/saveCart` |
| | 修改数量 | POST | `/cart/updateCart` |
| | 删除商品 | POST | `/cart/removeCart` |
| | 清空购物车 | POST | `/cart/removeCartByUserId` |
| **地址** | 查询地址 | GET | `/deliveryAddress/listDeliveryAddressByUserId` |
| | 地址详情 | GET | `/deliveryAddress/getDeliveryAddressById` |
| | 新增地址 | POST | `/deliveryAddress/saveDeliveryAddress` |
| | 修改地址 | POST | `/deliveryAddress/updateDeliveryAddress` |
| | 删除地址 | POST | `/deliveryAddress/removeDeliveryAddress` |
| **订单** | 创建订单 | POST | `/orders/createOrders` |
| | 订单详情 | GET | `/orders/getOrdersById` |
| | 历史订单 | GET | `/orders/listOrdersByUserId` |
| | 模拟支付 | POST | `/orders/payOrder` |

## 快速启动

### 1. 环境准备

- JDK 8 或更高版本
- Maven 3.6+
- MySQL 5.7+ / 8.0+

### 2. 创建数据库

```bash
mysql -u root -p
```

执行 `sql/init.sql` 脚本：

```bash
mysql -u root -p < sql/init.sql
```

或手动复制脚本内容到 MySQL 客户端执行。

### 3. 修改数据库配置

编辑 `src/main/resources/application.properties`：

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/elm?useUnicode=true&characterEncoding=UTF-8&serverTimezone=Asia/Shanghai
spring.datasource.username=root
spring.datasource.password=你的密码
```

### 4. 编译运行

```bash
# 编译
mvn clean install

# 运行
mvn spring-boot:run
```

或打包后运行：

```bash
mvn clean package
java -jar target/elmboot-1.0.0.jar
```

### 5. 验证服务

后端默认运行在 `http://localhost:8081`

```bash
curl "http://localhost:8081/user/getUserByIdByPass?userId=13800138000&password=123456"
```

## 单元测试

```bash
mvn test
```

测试覆盖：用户、商家、食品、购物车、地址、订单 6 大模块。

## 联调说明

- 后端端口：`8081`
- 前端端口：`5173`（Vite 默认）
- CORS 已配置，支持跨域访问
- 前端通过 `VITE_USE_MOCK=false` 环境变量切换为后端模式

## 演示账号

| 账号 | 密码 | 用户名 |
|------|------|--------|
| 13800138000 | 123456 | 张三 |
| 13800138001 | 123456 | 李四 |

## 数据库表结构

| 表名 | 说明 | 记录数（初始） |
|------|------|---------------|
| `user` | 用户表 | 2 |
| `business` | 商家表 | 5 |
| `food` | 食品表 | 25（每商家5个） |
| `cart` | 购物车表 | 3 |
| `deliveryaddress` | 送货地址表 | 3 |
| `orders` | 订单表 | 1 |
| `orderdetailet` | 订单明细表 | 3 |
