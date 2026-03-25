package com.disaster.relief.controller;

import com.disaster.relief.model.Donate;
import com.disaster.relief.repository.DonateRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/donate")
@CrossOrigin(origins = "http://localhost:5173")
public class DonateController {

    private final DonateRepository repo;

    public DonateController(DonateRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public String donate(@RequestBody Donate donate) {
        repo.save(donate);
        return "Donation saved!";
    }
}