package com.oilstore.service;

import com.oilstore.model.Order;
import com.oilstore.model.User;
import com.oilstore.repository.OrderRepository;
import com.oilstore.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    public Order placeOrder(Order order) {
        if (order.getUser() == null || order.getUser().getUserId() == null) {
            throw new IllegalArgumentException("User or userId must not be null");
        }

        Long userId = order.getUser().getUserId();
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        order.setUser(user);
        order.setOrderDate(LocalDateTime.now());

        return orderRepository.save(order);
    }

    public List<Order> getOrdersByUser(Long userId) {
        return orderRepository.findByUserUserId(userId);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order updateOrder(Long orderId, Order updatedOrder) {
        Order existingOrder = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id " + orderId));

        if (updatedOrder.getUser() != null && updatedOrder.getUser().getUserId() != null) {
            User user = userRepository.findById(updatedOrder.getUser().getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            existingOrder.setUser(user);
        }

        existingOrder.setProductName(updatedOrder.getProductName());
        existingOrder.setQuantity(updatedOrder.getQuantity());
        existingOrder.setTotalPrice(updatedOrder.getTotalPrice());
        // Optionally update order date or other fields as needed

        return orderRepository.save(existingOrder);
    }

    public void deleteOrder(Long orderId) {
        if (!orderRepository.existsById(orderId)) {
            throw new RuntimeException("Order not found with id " + orderId);
        }
        orderRepository.deleteById(orderId);
    }
}
