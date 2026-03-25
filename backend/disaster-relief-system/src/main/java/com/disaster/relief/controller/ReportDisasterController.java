package com.disaster.relief.controller;

import com.disaster.relief.model.ReportDisaster;
import com.disaster.relief.repository.ReportDisasterRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/report")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportDisasterController {

    private final ReportDisasterRepository repo;

    public ReportDisasterController(ReportDisasterRepository repo) {
        this.repo = repo;
    }

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<?> saveReport(
            @RequestParam("name") String name,
            @RequestParam("contact") String contact,
            @RequestParam("location") String location,
            @RequestParam("date") String date,
            @RequestParam("disasterType") String disasterType,
            @RequestParam("severity") String severity,
            @RequestParam("description") String description,
            @RequestParam(value = "file", required = false) MultipartFile file
    ) {
        try {

            // ✅ 🔍 DEBUG STARTS HERE
            System.out.println("Received request:");
            System.out.println("Name: " + name);
            System.out.println("Contact: " + contact);
            System.out.println("Location: " + location);
            System.out.println("Date: " + date);
            System.out.println("Disaster Type: " + disasterType);
            System.out.println("Severity: " + severity);
            System.out.println("Description: " + description);
            System.out.println("File: " + (file != null ? file.getOriginalFilename() : "NULL"));
            // ✅ 🔍 DEBUG ENDS HERE


            String fileName = null;

            // ✅ Handle file only if present
            if (file != null && !file.isEmpty()) {

                // ✅ Allowed file types
                String[] allowedExtensions = { "jpg", "jpeg", "png", "webp" };

                String originalFileName = file.getOriginalFilename();
                String extension = originalFileName.substring(originalFileName.lastIndexOf(".") + 1).toLowerCase();

                boolean isValid = false;
                for (String ext : allowedExtensions) {
                    if (ext.equals(extension)) {
                        isValid = true;
                        break;
                    }
                }

                if (!isValid) {
                    throw new RuntimeException("Invalid file type. Only JPG, PNG, WEBP allowed.");
                }

                // ✅ Use absolute path (better than temp folder)
                String uploadDir = "C:/uploads/";

                // ✅ Create unique filename
                 fileName = System.currentTimeMillis() + "_" + originalFileName;

                // ✅ Create directory if not exists
                java.io.File dir = new java.io.File(uploadDir);
                if (!dir.exists()) {
                    dir.mkdirs();
                }

                // ✅ Save file
                java.io.File destination = new java.io.File(uploadDir + fileName);
                file.transferTo(destination);

                // (Optional) return or store file path
                System.out.println("File saved at: " + destination.getAbsolutePath());
            }

            // ✅ Save data to DB
            ReportDisaster report = new ReportDisaster();
            report.setName(name);
            report.setContact(contact);
            report.setLocation(location);
            report.setDate(date);
            report.setDisasterType(disasterType);
            report.setSeverity(severity);
            report.setDescription(description);
            report.setImagePath(fileName); // can be null

            ReportDisaster savedReport = repo.save(report);

            // ✅ Proper success response
            return ResponseEntity.ok(savedReport);

        } catch (Exception e) {
            e.printStackTrace();

            // ✅ Proper error response (prevents white label page)
            return ResponseEntity
                    .badRequest()
                    .body("❌ Upload failed: " + e.getMessage());
        }
    }
}