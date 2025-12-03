package com.example.sources.service;

import com.example.sources.utils.properties.MailProperties;
import org.springframework.stereotype.Service;

import javax.mail.*;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeBodyPart;
import javax.mail.internet.MimeMessage;
import javax.mail.internet.MimeMultipart;
import java.io.File;
import java.util.Properties;

@Service
public class MailService {
    public boolean send(String subject, String text, String receiverEmail) {
        return send(subject, text, receiverEmail, null);
    }

    public boolean send(String subject, String text, String receiverEmail, String attachFilePath) {
        try{
            Properties mailProperties = MailProperties.getProperties();
            Session session = Session.getDefaultInstance(mailProperties, new Authenticator() {
                @Override
                protected PasswordAuthentication getPasswordAuthentication() {
                    return new PasswordAuthentication(mailProperties.getProperty("username"), mailProperties.getProperty("password"));
                }
            });

            MimeMessage mimeMessage = new MimeMessage(session);
            mimeMessage.setFrom(new InternetAddress("no-reply@gmail.com"));

            mimeMessage.setRecipient(Message.RecipientType.TO, new InternetAddress(receiverEmail));
            mimeMessage.setSubject(subject);
            mimeMessage.setText(text);

            if (attachFilePath != null) {
                MimeBodyPart attachmentPart = new MimeBodyPart();
                attachmentPart.attachFile(new File(attachFilePath));
                Multipart multipart = new MimeMultipart();
                multipart.addBodyPart(attachmentPart);
                mimeMessage.setContent(multipart);
            }

            Transport.send(mimeMessage);

            return true;
        }catch (Exception e){
            return false;
        }
    }
}
