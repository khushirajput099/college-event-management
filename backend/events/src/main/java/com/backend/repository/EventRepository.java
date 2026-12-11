package com.backend.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.backend.entity.Events;

public interface EventRepository extends JpaRepository<Events, Long> {
    
}
