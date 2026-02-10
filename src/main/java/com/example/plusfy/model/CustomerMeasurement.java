package com.example.plusfy.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.*;

@Entity
@Table(name = "customer_measurement")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class CustomerMeasurement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    private Double height;
    private Double weight;
    private Double chest;
    private Double waist;
    private Double hip;
}
