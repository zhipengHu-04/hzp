package com.yyds.elmboot.service;

import com.yyds.elmboot.entity.Business;
import java.util.List;

public interface BusinessService {
    List<Business> listBusinessByOrderTypeId(Integer orderTypeId);
    Business getBusinessById(Integer businessId);
}
