package com.mystartup.demo.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "menu_items")
public class MenuItem {

    @Id
    private int id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category;

    @Column(name = "is_spicy")
    private boolean isSpicy = false;

    private boolean available = true;

    private String description;

    @Column(nullable = false)
    private double price;

    @Column(name = "restaurant_id", nullable = false)
    private int restaurantId;

    @Column(name = "image_url", length = 1000)
    private String imageUrl;

    public MenuItem() {}

    public MenuItem(int id, String name, String category, boolean isSpicy, boolean available, String description, double price, int restaurantId, String imageUrl) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.isSpicy = isSpicy;
        this.available = available;
        this.description = description;
        this.price = price;
        this.restaurantId = restaurantId;
        this.imageUrl = imageUrl;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public boolean getIsSpicy() {
        return isSpicy;
    }

    public void setIsSpicy(boolean isSpicy) {
        this.isSpicy = isSpicy;
    }

    public boolean getAvailable() {
        return available;
    }

    public void setAvailable(boolean available) {
        this.available = available;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public int getRestaurantId() {
        return restaurantId;
    }

    public void setRestaurantId(int restaurantId) {
        this.restaurantId = restaurantId;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}