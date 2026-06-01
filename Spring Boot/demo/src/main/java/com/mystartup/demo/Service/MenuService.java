package com.mystartup.demo.Service;

import java.util.List;
import com.mystartup.demo.Model.MenuItem;

public interface MenuService {
    
    List<MenuItem> getAllItems();
    List<MenuItem> getItemsByRestaurantId(int restaurantId);
    MenuItem getItemById(int id);
    MenuItem addItem(MenuItem item);
    MenuItem updateItem(int id, MenuItem updatedItem);
    boolean deleteItem(int id);
}
