package com.backend.entity;
import java.math.BigDecimal;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

@Entity @Table(name = "bookings", uniqueConstraints = @UniqueConstraint(columnNames = "booking_code"))

public class Booking {
@Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
  @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "user_id", nullable = false) private User user;
  @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "ticket_type_id", nullable = false) private TicketType ticketType;
    @Column(nullable = false) private int quantity;
    @Column(nullable = false, precision = 10, scale = 2) private BigDecimal totalAmount;    
    @Enumerated(EnumType.STRING) private BookingStatus status = BookingStatus  status= BookingStatus.CONFIRMED;
    @Column(name = "booking_code", nullable =  false, length = 12) private String bookingCode;
}
