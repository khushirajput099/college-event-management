package com.backend.controller;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.backend.entity.Events;
import com.backend.service.EventService;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:4200")
public class EventController {

    private final EventService service;

    public EventController(EventService service) {
        this.service = service;
    }
    @PostMapping
    public Events addEvent(@RequestBody Events event) {
        return service.saveEvent(event);
    }

    @GetMapping
    public List<Events> getAllEvents() {
        return service.getAllEvents();
    }
}

