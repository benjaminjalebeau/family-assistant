package com.ben.familyassistant.service;

import com.ben.familyassistant.model.FamilyMember;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class GroqService {

    private static final String GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
    private static final String MODEL = "llama-3.1-8b-instant";

    @Value("${groq.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;
    private final FamilyService familyService;

    public GroqService(RestTemplate restTemplate, ObjectMapper objectMapper, FamilyService familyService) {
        this.restTemplate = restTemplate;
        this.objectMapper = objectMapper;
        this.familyService = familyService;
    }

    public String chat(String userMessage, List<Map<String, String>> history) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Authorization", "Bearer " + apiKey);

        List<Map<String, String>> messages = new ArrayList<>();
        messages.add(Map.of("role", "system", "content", buildSystemPrompt()));
        if (history != null) {
            messages.addAll(history);
        }
        messages.add(Map.of("role", "user", "content", userMessage));

        Map<String, Object> body = Map.of("model", MODEL, "messages", messages);

        try {
            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
            String responseJson = restTemplate.postForObject(GROQ_URL, request, String.class);
            JsonNode root = objectMapper.readTree(responseJson);
            return root.at("/choices/0/message/content").asText("No response from Groq.");
        } catch (Exception e) {
            return "Error communicating with Groq: " + e.getMessage();
        }
    }

    public List<FamilyMember> generateFamilyMembers(int count) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Authorization", "Bearer " + apiKey);

        String prompt = String.format(
                "Generate %d fake family members as a JSON array. Each object must have exactly these fields: " +
                "name (full name), role (one of: Father, Mother, Son, Daughter, Grandfather, Grandmother, Uncle, Aunt), " +
                "age (integer), occupation (job title), city (city name), " +
                "school (school name if student, otherwise null), " +
                "interests (comma-separated hobbies), notes (1-2 sentence bio). " +
                "Return ONLY the JSON array with no explanation or markdown.", count);

        List<Map<String, String>> messages = List.of(Map.of("role", "user", "content", prompt));
        Map<String, Object> body = Map.of("model", MODEL, "messages", messages);

        try {
            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
            String responseJson = restTemplate.postForObject(GROQ_URL, request, String.class);
            JsonNode root = objectMapper.readTree(responseJson);
            String content = root.at("/choices/0/message/content").asText("");

            // Strip markdown code fences if present
            content = content.replaceAll("(?s)```json\\s*", "").replaceAll("(?s)```\\s*", "").trim();

            JsonNode array = objectMapper.readTree(content);
            List<FamilyMember> members = new ArrayList<>();
            for (JsonNode node : array) {
                FamilyMember member = new FamilyMember();
                member.setName(node.path("name").asText(null));
                member.setRole(node.path("role").asText(null));
                member.setAge(node.path("age").asInt(0));
                member.setOccupation(node.path("occupation").asText(null));
                member.setCity(node.path("city").asText(null));
                member.setSchool(node.path("school").asText(null));
                member.setInterests(node.path("interests").asText(null));
                member.setNotes(node.path("notes").asText(null));
                members.add(member);
            }
            return members;
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate family members: " + e.getMessage(), e);
        }
    }

    private String buildSystemPrompt() {
        List<FamilyMember> members = familyService.getAllFamilyMembers();
        StringBuilder prompt = new StringBuilder(
                "You are a helpful family assistant. Here are the members of the family you are assisting:\n\n"
        );
        for (FamilyMember member : members) {
            prompt.append(String.format("- %s, %s, age %d", member.getName(), member.getRole(), member.getAge()));
            if (member.getOccupation() != null) prompt.append(String.format(", occupation: %s", member.getOccupation()));
            if (member.getCity() != null) prompt.append(String.format(", city: %s", member.getCity()));
            if (member.getSchool() != null) prompt.append(String.format(", school: %s", member.getSchool()));
            if (member.getInterests() != null) prompt.append(String.format(", interests: %s", member.getInterests()));
            if (member.getNotes() != null) prompt.append(String.format(", notes: %s", member.getNotes()));
            prompt.append("\n");
        }
        prompt.append("\nOnly use the information provided about each family member. ")
              .append("Do not invent or assume any details not explicitly listed. ")
              .append("If you don't have enough information to answer a question, say so rather than guessing.");
        return prompt.toString();
    }
}
