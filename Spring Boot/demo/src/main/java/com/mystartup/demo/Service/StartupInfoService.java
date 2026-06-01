package com.mystartup.demo.Service;

import org.springframework.stereotype.Service;

@Service
public class StartupInfoService {
    public String getInfo() {
        return "MyStartup — building the future of X since 2026";
    }
}
