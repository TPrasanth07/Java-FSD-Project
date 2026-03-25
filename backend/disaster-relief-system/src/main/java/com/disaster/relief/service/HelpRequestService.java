package com.disaster.relief.service;

import com.disaster.relief.model.HelpRequest;
import com.disaster.relief.repository.HelpRequestRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HelpRequestService {

    private final HelpRequestRepository repository;

    public HelpRequestService(HelpRequestRepository repository) {
        this.repository = repository;
    }

    public HelpRequest save(HelpRequest request) {
        return repository.save(request);
    }

    public List<HelpRequest> getAll() {
        return repository.findAll();
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}