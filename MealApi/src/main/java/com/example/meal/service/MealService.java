package com.example.meal.service;

import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class MealService {

    private final RestTemplate restTemplate = new RestTemplate();

    public Map<String, Object> getMeals(String name) {
        String url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" +
                (name == null || name.isEmpty() ? "Arrabiata" : name);

        return restTemplate.getForObject(url, Map.class);
    }
}

