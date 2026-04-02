package com.ben.familyassistant.controller;

import com.ben.familyassistant.dto.GenerateRequest;
import com.ben.familyassistant.model.FamilyMember;
import com.ben.familyassistant.service.FamilyService;
import com.ben.familyassistant.service.GroqService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/family")
public class FamilyController {

    private final FamilyService familyService;
    private final GroqService groqService;

    public FamilyController(FamilyService familyService, GroqService groqService) {
        this.familyService = familyService;
        this.groqService = groqService;
    }

    @GetMapping
    public List<FamilyMember> getFamily() {
        return familyService.getAllFamilyMembers();
    }

    @PostMapping
    public FamilyMember addMember(@RequestBody FamilyMember member) {
        return familyService.save(member);
    }

    @DeleteMapping("/{id}")
    public void deleteMember(@PathVariable Long id) {
        familyService.delete(id);
    }

    @PostMapping("/generate")
    public List<FamilyMember> generate(@RequestBody GenerateRequest request) {
        List<FamilyMember> generated = groqService.generateFamilyMembers(request.getCount());
        generated.forEach(familyService::save);
        return familyService.getAllFamilyMembers();
    }
}
