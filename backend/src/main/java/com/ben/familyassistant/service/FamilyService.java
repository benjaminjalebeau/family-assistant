package com.ben.familyassistant.service;

import com.ben.familyassistant.model.FamilyMember;
import com.ben.familyassistant.repository.FamilyMemberRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FamilyService {

    private final FamilyMemberRepository repository;

    public FamilyService(FamilyMemberRepository repository) {
        this.repository = repository;
    }

    public List<FamilyMember> getAllFamilyMembers() {
        return repository.findAll();
    }

    public FamilyMember save(FamilyMember member) {
        return repository.save(member);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
