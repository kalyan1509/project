package com.project.ecom_project.repo;

import com.project.ecom_project.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ProductRepo extends JpaRepository<Product, Integer> {

    /**
     * Search across name, description and brand (case-insensitive).
     * Uses JPQL and entity properties, so it doesn't rely on DB column naming.
     */
    @Query("SELECT p FROM Product p WHERE LOWER(p.name) LIKE LOWER(CONCAT('%', :kw, '%')) " +
            "OR LOWER(p.description) LIKE LOWER(CONCAT('%', :kw, '%')) " +
            "OR LOWER(p.brand) LIKE LOWER(CONCAT('%', :kw, '%'))")
    List<Product> searchProduct(@Param("kw") String kw);
}
