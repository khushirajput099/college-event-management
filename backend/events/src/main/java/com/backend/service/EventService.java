

package com.backend.service;

import org.springframework.stereotype.Service;
import com.backend.entity.Events;
import com.backend.repository.EventRepository;
import java.util.List;

@Service
public class EventService {

    private final EventRepository repository;

    public EventService(EventRepository repository) {
        this.repository = repository;
    }

    public Events saveEvent(Events event) {
        return repository.save(event);
    }

    public List<Events> getAllEvents() {
        return repository.findAll();
    }
}