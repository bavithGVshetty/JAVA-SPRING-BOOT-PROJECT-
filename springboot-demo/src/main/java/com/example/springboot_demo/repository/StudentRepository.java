package com.example.springboot_demo.repository;
import com.example.springboot_demo.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student,Long> {
    
}
