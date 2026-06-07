package com.example.announcement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.announcement.model.Announcement;
import java.util.List;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findByTitleContainingIgnoreCase(String keyword);
    List<Announcement> findByCategory(String category);
    List<Announcement> findAllByOrderByCreatedAtDesc();
}
