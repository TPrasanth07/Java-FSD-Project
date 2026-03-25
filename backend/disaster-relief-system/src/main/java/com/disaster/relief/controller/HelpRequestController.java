package com.disaster.relief.controller;

import com.disaster.relief.model.HelpRequest;
import com.disaster.relief.service.HelpRequestService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/help")
@CrossOrigin(origins = "http://localhost:5173")
public class HelpRequestController {

    private final HelpRequestService service;

    public HelpRequestController(HelpRequestService service) {
        this.service = service;
    }

    @PostMapping
    public HelpRequest save(@RequestBody HelpRequest request) {
        return service.save(request);
    }

    @GetMapping
    public List<HelpRequest> getAll() {
        return service.getAll();
    }

    @DeleteMapping("/{id}")
    public String
    delete(@PathVariable Long id) {
        service.delete(id);
        return "Deleted successfully";
    }
}