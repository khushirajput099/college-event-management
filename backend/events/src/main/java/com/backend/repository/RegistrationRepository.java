package com.backend.repository;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.backend.entity.Registration;
public interface RegistrationRepository extends JpaRepository<Registration, Long> {

    List<Registration> findByStudentEmail(String studentEmail);

    boolean existsByEventIdAndStudentEmail(Long eventId, String studentEmail);
}