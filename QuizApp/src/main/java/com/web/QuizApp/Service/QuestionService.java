package com.web.QuizApp.Service;

import com.web.QuizApp.Model.Questions;
import com.web.QuizApp.Repo.QuestionRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class QuestionService {

    @Autowired
    QuestionRepo repo;

    public ResponseEntity<List<Questions>> getAllQuestions() {
        try{
            return new ResponseEntity<>(repo.findAll(), HttpStatus.OK);
        }catch (Exception e){
            e.printStackTrace();
        }
        return new ResponseEntity<>(new ArrayList<>(), HttpStatus.BAD_REQUEST);

    }

    public ResponseEntity<List<Questions>> findByCategory(String category) {
        try{
            return new ResponseEntity<>(repo.findByCategory(category),HttpStatus.OK);
        }catch (Exception e){
            e.printStackTrace();
        }
        return new ResponseEntity<>(repo.findByCategory(category),HttpStatus.BAD_REQUEST);

    }

    public List<Questions> findByDifficulty(String diff) {
        return repo.findByDifficulty(diff);
    }

    public ResponseEntity<String> addQuestion(Questions questions) {
        try{
            repo.save(questions);
            return new ResponseEntity<>("Question Added ",HttpStatus.CREATED);
        }catch (Exception e){
            e.printStackTrace();
        }
        return new ResponseEntity<>("Question failed to add",HttpStatus.NOT_ACCEPTABLE);

    }
}
