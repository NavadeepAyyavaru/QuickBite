package com.mystartup.demo.Repository;

import com.mystartup.demo.Model.User;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
   
    Optional<User> findByEmail(String email);    
}
//kdJj+CQSShhkosJ64+TLd+dRMWFYuamvQpwY/SY/g4ppKmEsw4KexQM1hi3XtanDO98F57tDBjWyrMIq6XVcow==