package com.bookapp.ReadZone.service;

import com.bookapp.ReadZone.entity.Admin;

public interface AdminService {
    Admin authenticate(String username, String password);
}