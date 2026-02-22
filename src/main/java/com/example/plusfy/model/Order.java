package com.example.plusfy.model;

import lombok.*;
import lombok.experimental.FieldDefaults;
import org.hibernate.annotations.CreationTimestamp;

import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    Customer customer;

    @Column(nullable = false, length = 50)
    OrderStatus status;

    @OneToMany(mappedBy = "order")
    List<PaymentTransaction> paymentTransactions;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_staff_id")
    Staff assignedStaff;

    @Column(name = "order_code")
    String orderCode;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_status")
    PaymentStatus paymentStatus;

    @Enumerated(EnumType.STRING)
    @Column(name = "shipping_status")
    ShippingStatus shippingStatus;

    @Column(name = "subtotal")
    BigDecimal subtotal;

    @Column(name = "shipping_fee")
    BigDecimal shippingFee;

    @Column(name = "total_amount")
    BigDecimal totalAmount;

    @Column(name = "receiver_name")
    String receiverName;

    @Column(name = "receiver_phone")
    String receiverPhone;

    @Column(name = "address_line")
    String addressLine;

    @Column(name = "ward")
    String ward;

    @Column(name = "district")
    String district;

    @Column(name = "city")
    String city;

    @Column(name = "shipped_at")
    LocalDateTime shippedAt;

    @Column(name = "delivered_at")
    LocalDateTime deliveredAt;

    @Column(name = "delivered_proof_url")
    String deliveredProofUrl;

    @Column(name = "shipping_note")
    String shippingNote;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    LocalDateTime createdAt;

    @OneToMany(
        mappedBy = "order",
        cascade = CascadeType.ALL,
        orphanRemoval = true
    )
    List<OrderItem> orderItems;
}
