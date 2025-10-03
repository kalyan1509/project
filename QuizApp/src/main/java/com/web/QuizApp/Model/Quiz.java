package com.web.QuizApp.Model;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.GeneratorType;

import java.util.List;

@Entity
@Data
public class Quiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String title;

    @ManyToMany
    private List<Questions> questions;
}
