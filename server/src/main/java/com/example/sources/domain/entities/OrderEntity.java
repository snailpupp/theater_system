package com.example.sources.domain.entities;

import lombok.*;

import javax.persistence.*;
import javax.validation.constraints.Min;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "order_entities")
public class OrderEntity {
    @Id
    @Setter(AccessLevel.PROTECTED)
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @Min(value = 1)
    private Integer count;

    @ManyToOne
    @JoinColumn(name = "profile_id", referencedColumnName = "id")
    private ProfileInfo profile;

    @ManyToOne
    @JoinColumn(name = "record_id", referencedColumnName = "id")
    private ProductionRecord record;

    @OneToOne(mappedBy = "orderEntity", orphanRemoval = true, cascade = CascadeType.ALL)
    private Comment comment;
}
