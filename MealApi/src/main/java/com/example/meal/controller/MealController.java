package com.example.meal.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.example.meal.service.MealService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class MealController {
	
	private final MealService mealService; 
	
	public MealController(MealService mealService) {
		this.mealService = mealService;
	}
	
	@GetMapping("/meals")
	public Object getMeal(@RequestParam(required = false) String name) {
		return mealService.getMeals(name);
	}
}
