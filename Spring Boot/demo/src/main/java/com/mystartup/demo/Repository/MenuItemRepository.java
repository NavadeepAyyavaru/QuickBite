package com.mystartup.demo.Repository;

import com.mystartup.demo.Model.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Integer> {

    // Fetch menu items that belong to a particular restaurant
    List<MenuItem> findByRestaurantId(int restaurantId);
}
