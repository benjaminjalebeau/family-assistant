package com.ben.familyassistant.config;

import com.ben.familyassistant.model.FamilyMember;
import com.ben.familyassistant.repository.FamilyMemberRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final FamilyMemberRepository repository;

    public DataInitializer(FamilyMemberRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;

        repository.save(new FamilyMember(null, "John", "Father", 45, null, null, null, null, null));
        repository.save(new FamilyMember(null, "Jane", "Mother", 42, null, null, null, null, null));
        repository.save(new FamilyMember(null, "Sam", "Son", 18, null, null, null, null, null));
    }
}
