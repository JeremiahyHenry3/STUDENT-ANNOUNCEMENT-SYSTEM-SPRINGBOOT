package com.example.announcement.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.announcement.repository.AnnouncementRepository;
import com.example.announcement.model.Announcement;
import java.util.List;

@RestController
@RequestMapping("/api/announcements")
@CrossOrigin(origins = "http://localhost:3000")
public class AnnouncementRestController {
    
    @Autowired
    private AnnouncementRepository announcementRepository;
    
    @GetMapping
    public ResponseEntity<List<Announcement>> getAllAnnouncements() {
        List<Announcement> announcements = announcementRepository.findAllByOrderByCreatedAtDesc();
        return ResponseEntity.ok(announcements);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Announcement> getAnnouncementById(@PathVariable Long id) {
        return announcementRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Announcement>> searchAnnouncements(@RequestParam String keyword) {
        List<Announcement> announcements = announcementRepository.findByTitleContainingIgnoreCase(keyword);
        return ResponseEntity.ok(announcements);
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Announcement>> getAnnouncementsByCategory(@PathVariable String category) {
        List<Announcement> announcements = announcementRepository.findByCategory(category);
        return ResponseEntity.ok(announcements);
    }
    
    @PostMapping
    public ResponseEntity<Announcement> createAnnouncement(@RequestBody Announcement announcement) {
        Announcement savedAnnouncement = announcementRepository.save(announcement);
        return ResponseEntity.ok(savedAnnouncement);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Announcement> updateAnnouncement(
            @PathVariable Long id, 
            @RequestBody Announcement announcement) {
        return announcementRepository.findById(id)
            .map(existing -> {
                existing.setTitle(announcement.getTitle());
                existing.setCategory(announcement.getCategory());
                existing.setPriority(announcement.getPriority());
                existing.setDescription(announcement.getDescription());
                Announcement updated = announcementRepository.save(existing);
                return ResponseEntity.ok(updated);
            })
            .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAnnouncement(@PathVariable Long id) {
        if (announcementRepository.existsById(id)) {
            announcementRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
