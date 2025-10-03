package com.project.ecom_project.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.Column;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Date;
@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "product")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "description")
    private String description;

    @Column(name = "brand")
    private String brand;

    @Column(name = "price")
    private BigDecimal price;

    @Column(name = "category")
    private String category;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern ="dd-MM-yyyy")
    @Column(name = "release_date")   // ✅ matches DB column
    private Date releaseDate;

    @Column(name = "stock_quantity") // ✅ matches DB column
    private int stockQuantity;

    @Column(name = "product_available") // ✅ matches DB column
    private boolean productAvailable;

    @Column(name = "image_name") // ✅ matches DB column
    private String imageName;

    @Column(name = "image_type") // ✅ matches DB column
    private String imageType;

    @Column(name = "image_data", columnDefinition = "bytea") // ✅ matches DB column
    private byte[] imageData;
}
