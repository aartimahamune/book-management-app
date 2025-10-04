package com.bookapp.ReadZone.controller;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.bookapp.ReadZone.entity.Admin;
import com.bookapp.ReadZone.service.AdminService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody Admin admin, HttpSession session) {
        Admin authenticatedAdmin = adminService.authenticate(admin.getUsername(), admin.getPassword());
        if (authenticatedAdmin != null) {
            session.setAttribute("adminLoggedIn", true); // store session flag
            session.setAttribute("adminUsername", authenticatedAdmin.getUsername());
            return ResponseEntity.ok("Login successful");
        } else {
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<String> logout(HttpSession session) {
        session.invalidate(); // destroy session
        return ResponseEntity.ok("Logout successful");
    }

    @GetMapping("/check")
    public ResponseEntity<Boolean> checkLogin(HttpSession session) {
        Boolean loggedIn = (Boolean) session.getAttribute("adminLoggedIn");
        return ResponseEntity.ok(loggedIn != null && loggedIn);
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(HttpSession session) {
        Boolean loggedIn = (Boolean) session.getAttribute("adminLoggedIn");
        String username = (String) session.getAttribute("adminUsername");

        if (loggedIn != null && loggedIn && username != null) {
            return ResponseEntity.ok(new ProfileResponse(username));
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Not logged in");
        }
    }

    static class ProfileResponse {
        public String username;
        public ProfileResponse(String username) {
            this.username = username;
        }
    }
}
