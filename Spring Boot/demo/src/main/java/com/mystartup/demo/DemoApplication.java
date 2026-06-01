package com.mystartup.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

import com.mystartup.demo.Service.GreetingService;
import com.mystartup.demo.Service.StartupInfoService;

@SpringBootApplication
public class DemoApplication {

	public static void main(String[] args) {
		ApplicationContext  context = SpringApplication.run(DemoApplication.class, args);

		StartupInfoService infoService = context.getBean(StartupInfoService.class);

		GreetingService greetingService = context.getBean(GreetingService.class);

		System.out.println(greetingService.greet("Alice"));

		System.out.println(infoService.getInfo());
	}

}
