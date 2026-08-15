package com.backend.entity;
import java.math.BigDecimal;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity @Table(name = "Ticket_types") 
public class TicketType {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long  id;
    @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "event_id", nullable = false) private Event event;
    @Column(nullable = false, length  = 50) private String name;
    @Column(nullable = false, precision = 8, scale = 2) private BigDecimal price; 
    @Column(nullable = false) private int capacity;
    @Column(nullable = false) private int sold = 0;
}
