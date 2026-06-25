package com.yyds.elmboot.entity;

import java.math.BigDecimal;

public class Orders {
    private Integer orderId;
    private String userId;
    private Integer businessId;
    private String orderDate;
    private BigDecimal orderTotal;
    private Integer daId;
    private Integer orderState; // 0:未支付 1:已支付 2:已接单 3:配送中 4:已完成

    public Integer getOrderId() { return orderId; }
    public void setOrderId(Integer orderId) { this.orderId = orderId; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public Integer getBusinessId() { return businessId; }
    public void setBusinessId(Integer businessId) { this.businessId = businessId; }

    public String getOrderDate() { return orderDate; }
    public void setOrderDate(String orderDate) { this.orderDate = orderDate; }

    public BigDecimal getOrderTotal() { return orderTotal; }
    public void setOrderTotal(BigDecimal orderTotal) { this.orderTotal = orderTotal; }

    public Integer getDaId() { return daId; }
    public void setDaId(Integer daId) { this.daId = daId; }

    public Integer getOrderState() { return orderState; }
    public void setOrderState(Integer orderState) { this.orderState = orderState; }
}
