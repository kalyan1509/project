package com.project.ecom_project.controller;

import com.project.ecom_project.model.Product;
import com.project.ecom_project.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class ProductController {

    @Autowired
    private ProductService service;

    @RequestMapping("/")
    public String greet(){
        return "hello project";
    }

    @GetMapping("/products")
    public ResponseEntity<List<Product>> getAllProducts(){
        return new ResponseEntity<>(service.getAllProducts(), HttpStatus.OK);
    }

    @GetMapping("product/{prodId}")
    public ResponseEntity<Product> getProduct(@PathVariable int prodId){
        Product product = service.getProduct(prodId);
        if(product!=null)
            return new ResponseEntity<>(product,HttpStatus.OK);
        else
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    // Make sure the endpoint accepts multipart/form-data
    @PostMapping(value = "/product", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> addProduct(@RequestPart Product product,
                                        @RequestPart MultipartFile imageFile){
        try {
            Product product1 = service.addProduct(product, imageFile);
            return new ResponseEntity<>(product1,HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(),HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/product/{id}/image")
    public ResponseEntity<byte[]> getImageByProdId(@PathVariable int id){
        Product product = service.getProduct(id);
        if (product == null || product.getImageData() == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        byte[] imageFile = product.getImageData();
        MediaType mediaType = MediaType.APPLICATION_OCTET_STREAM;
        try {
            if (product.getImageType() != null) {
                mediaType = MediaType.parseMediaType(product.getImageType());
            }
        } catch (Exception ignored) { }
        return ResponseEntity.ok().contentType(mediaType).body(imageFile);
    }

    // Make sure the endpoint accepts multipart/form-data
    @PutMapping(value = "/product/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<String> updateProd(@PathVariable int id,@RequestPart Product product,
                                             @RequestPart MultipartFile imageFile){
        Product product1 = null;
        try {
            product1 = service.updateProd(id,product,imageFile);
        } catch (IOException e) {
            return new ResponseEntity<>("Failed to Update",HttpStatus.BAD_REQUEST);
        }
        if(product1!=null){
            return new ResponseEntity<>("Updated",HttpStatus.OK);
        }else{
            return new ResponseEntity<>("Failed to Update",HttpStatus.BAD_REQUEST);
        }
    }
    @DeleteMapping("/product/{id}")
    public ResponseEntity<String> deleteProd(@PathVariable int id){
        Product product=service.getProduct(id);
        if(product!=null){
            service.deleteProd(id);
            return new ResponseEntity<>("Deleted",HttpStatus.OK);
        }else{
            return  new ResponseEntity<>("Failed to Delete",HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/product/search")
    public ResponseEntity<List<Product>> searchProd(@RequestParam String keyword){
        List<Product> products = service.searchProd(keyword);
        return new ResponseEntity<>(products,HttpStatus.OK);
    }
}
