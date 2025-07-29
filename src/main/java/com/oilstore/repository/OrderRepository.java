package com.oilstore.repository;

import com.oilstore.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

 public interface OrderRepository extends JpaRepository<Order, Long> {
  // List<Order> findByUserId(Long userId);
   List<Order> findByUserUserId(Long userId);
    //List<Order> findByUser_UserId(Long userId); // ✅ Update method name

}