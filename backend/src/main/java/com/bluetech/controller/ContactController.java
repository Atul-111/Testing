package com.bluetech.controller;

import com.bluetech.model.ContactRequest;
import javax.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactController {

    private static final Logger logger = LoggerFactory.getLogger(ContactController.class);

    private final JavaMailSender mailSender;
    private final String recipientEmail;
    private final String mailFrom;

    public ContactController(JavaMailSender mailSender,
                             @Value("${app.contact.recipient}") String recipientEmail,
                             @Value("${spring.mail.from}") String mailFrom) {
        this.mailSender = mailSender;
        this.recipientEmail = recipientEmail;
        this.mailFrom = mailFrom;
    }

    @PostMapping
    public ResponseEntity<String> sendContactEmail(@Valid @RequestBody ContactRequest request) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(mailFrom);
        message.setTo(recipientEmail);
        message.setSubject("New contact request from " + request.getName());
        message.setText(String.format(
                "Name: %s%nEmail: %s%nSubject: %s%n%nMessage:%n%s",
                request.getName(), request.getEmail(), request.getSubject(), request.getMessage())
        );

        try {
            mailSender.send(message);
            return ResponseEntity.ok("Your message has been sent successfully.");
        } catch (MailException ex) {
            logger.error("Failed to send contact email", ex);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to send email: " + ex.getMessage());
        }
    }
}
