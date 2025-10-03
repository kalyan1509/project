package com.web.QuizApp.Repo;

import com.web.QuizApp.Model.Questions;
import com.web.QuizApp.Model.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QuizRepo extends JpaRepository<Quiz,Integer> {

}
