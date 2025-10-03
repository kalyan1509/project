package com.web.QuizApp.Repo;


import com.web.QuizApp.Model.Questions;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepo extends JpaRepository<Questions,Integer> {

    List<Questions> findByCategory(String category);

    List<Questions> findByDifficulty(String diff);


    @Query(value = "SELECT * from questions q WHERE q.category=:category ORDER BY RAND() LIMIT :numQ" , nativeQuery = true)
    List<Questions> findRandomQuestionsByCategory(String category, int numQ);
}
