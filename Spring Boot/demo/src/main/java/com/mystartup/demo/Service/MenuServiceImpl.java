package com.mystartup.demo.Service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.mystartup.demo.Model.MenuItem;
import com.mystartup.demo.Repository.MenuItemRepository;

@Service
@SuppressWarnings("null")
public class MenuServiceImpl implements MenuService {

    private final MenuItemRepository menuItemRepository;

    public MenuServiceImpl(MenuItemRepository menuItemRepository) {
        this.menuItemRepository = menuItemRepository;
    }

    @Override
    public List<MenuItem> getAllItems() {
        return menuItemRepository.findAll();
    }

    @Override
    public List<MenuItem> getItemsByRestaurantId(int restaurantId) {
        return menuItemRepository.findByRestaurantId(restaurantId);
    }

    @Override
    public MenuItem getItemById(int id) {
        return menuItemRepository.findById(id).orElse(null);
    }

    @Override
    public MenuItem addItem(MenuItem item) {
        return menuItemRepository.save(item);
    }

    @Override
    public MenuItem updateItem(int id, MenuItem updatedItem) {
        return menuItemRepository.findById(id).map(existing -> {
            existing.setName(updatedItem.getName());
            existing.setPrice(updatedItem.getPrice());
            existing.setCategory(updatedItem.getCategory());
            existing.setIsSpicy(updatedItem.getIsSpicy());
            existing.setAvailable(updatedItem.getAvailable());
            existing.setDescription(updatedItem.getDescription());
            existing.setRestaurantId(updatedItem.getRestaurantId());
            existing.setImageUrl(updatedItem.getImageUrl());
            return menuItemRepository.save(existing);
        }).orElse(null);
    }

    @Override
    public boolean deleteItem(int id) {
        if (menuItemRepository.existsById(id)) {
            menuItemRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
