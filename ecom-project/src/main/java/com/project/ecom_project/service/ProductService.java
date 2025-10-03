package com.project.ecom_project.service;

import com.project.ecom_project.model.Product;
import com.project.ecom_project.repo.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    @Autowired
    private ProductRepo repo;

    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    public Product getProduct(int prodId) {
        return repo.findById(prodId).orElse(null);
    }

    public Product addProduct(Product product, MultipartFile imageFile) throws IOException {
        if (imageFile != null && !imageFile.isEmpty()) {
            product.setImageName(imageFile.getOriginalFilename());
            product.setImageType(imageFile.getContentType());
            product.setImageData(imageFile.getBytes());
        }
        return repo.save(product);
    }

    /**
     * Update the existing product. We look up the existing entity first and update its fields,
     * then save. This avoids overwriting the id / creating a new row.
     */
    public Product updateProd(int id, Product incoming, MultipartFile imageFile) throws IOException {
        Optional<Product> existingOpt = repo.findById(id);
        if (!existingOpt.isPresent()) {
            return null; // not found
        }

        Product existing = existingOpt.get();

        // copy fields from incoming to existing (do not change id)
        existing.setName(incoming.getName());
        existing.setDescription(incoming.getDescription());
        existing.setBrand(incoming.getBrand());
        existing.setPrice(incoming.getPrice());
        existing.setCategory(incoming.getCategory());
        existing.setReleaseDate(incoming.getReleaseDate());
        existing.setStockQuantity(incoming.getStockQuantity());
        existing.setProductAvailable(incoming.isProductAvailable());
        // images: replace only if provided
        if (imageFile != null && !imageFile.isEmpty()) {
            existing.setImageData(imageFile.getBytes());
            existing.setImageName(imageFile.getOriginalFilename());
            existing.setImageType(imageFile.getContentType());
        }

        return repo.save(existing);
    }

    public void deleteProd(int id) {
        repo.deleteById(id);
    }

    // Renamed to be explicit: this performs a search (not a delete)
    public List<Product> searchProd(String keyword) {
        return repo.searchProduct(keyword);
    }
}
