package com.web.QuizApp.Controller;

import com.web.QuizApp.Model.Questions;
import com.web.QuizApp.Service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("question")
public class QuestionController {

    @Autowired
    QuestionService service;
    @GetMapping("allquestions")
    public ResponseEntity<List<Questions>> getAllQuestion(){
        return service.getAllQuestions();
    }


    @GetMapping("category/{category}")
    public ResponseEntity<List<Questions>> findByCategory(@PathVariable String category){
        return service.findByCategory(category);
    }

    @GetMapping("difficulty/{diff}")
    public List<Questions> findByDifficulty(@PathVariable String diff){
        return service.findByDifficulty(diff);
    }

    @PostMapping("add")
    public ResponseEntity<String> addQuestion(@RequestBody Questions questions){
        return service.addQuestion(questions);
    }
}
