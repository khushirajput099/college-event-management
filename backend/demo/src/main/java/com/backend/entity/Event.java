package com.backend.entity;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale.Category;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;


@Entity @Table(name = "events")
public class Event {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
     @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "organizer_id", nullable = false) private User organizer;
     @Column(nullable = false, length = 150) private String title;
     @Column(nullable = false, length = 150) private String venue;
     @Column(nullable = false) private LocalDateTime eventDate;
     @Enumerated(EnumType.STRING) @Column(nullable = false) private Category category;
     @Enumerated(EnumType.String) private EventStatus status = EventStatus.UPCOMING;

     @OneToMany(mappedBy = "event", cascade = CascadeType.ALL, orphanRemoval = true)
     private List<TicketType> ticketType = new ArrayList<>();


    
}

