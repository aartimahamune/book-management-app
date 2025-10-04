package com.bookapp.ReadZone.serviceimplementation;
import org.springframework.stereotype.Service;

import com.bookapp.ReadZone.entity.Admin;
import com.bookapp.ReadZone.repository.AdminRepository;
import com.bookapp.ReadZone.service.AdminService;

@Service
public class AdminServiceImplementation implements AdminService{

	private final AdminRepository adminRepository;
	public AdminServiceImplementation(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }
	@Override
    public Admin authenticate(String username, String password) {
        Admin admin = adminRepository.findByUsername(username);
        if (admin != null && admin.getPassword().equals(password)) {
            return admin;
        }
        return null;
    }
}
