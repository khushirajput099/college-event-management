package com.backend.repository;
import com.backend.entity.TicketType;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ticketTypeRepo extends JpaRepository<TicketType, Long> {
    
}
