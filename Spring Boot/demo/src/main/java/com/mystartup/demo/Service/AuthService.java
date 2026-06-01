package com.mystartup.demo.Service;

public interface AuthService {
    
    String register(String email, String password, String role);
    String login(String email, String password);
    
}
