package com.backend.service;
import java.util.List;
import org.springframework.stereotype.Service;
import com.backend.entity.Registration;
import com.backend.repository.RegistrationRepository;

@Service
public class RegistrationService {

    private final RegistrationRepository repository;

    public RegistrationService(RegistrationRepository repository) {
        this.repository = repository;
    }

    public Registration registerEvent(Registration registration) {
        String email = (registration.getStudentEmail() == null || registration.getStudentEmail().isBlank())
                ? "guest@college.edu"
                : registration.getStudentEmail().trim().toLowerCase();
        registration.setStudentEmail(email);

        if (registration.getEventId() != null
                && repository.existsByEventIdAndStudentEmail(registration.getEventId(), email)) {
            throw new IllegalStateException("Already registered for this event!");
        }

        return repository.save(registration);
    }

    public List<Registration> getRegistrations(String studentEmail) {
        if (studentEmail == null || studentEmail.isBlank()) {
            return repository.findAll();
        }
        return repository.findByStudentEmail(studentEmail.trim().toLowerCase());
    }

    public boolean cancelRegistration(Long id) {
        if (!repository.existsById(id)) {
            return false;
        }
        repository.deleteById(id);
        return true;
    }
}
