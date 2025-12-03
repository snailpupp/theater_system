package com.example.sources.domain.entities;

import com.example.sources.domain.enums.RecordState;
import lombok.*;

import javax.persistence.*;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotNull;
import java.util.Date;
import java.util.List;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "production_records")
public class ProductionRecord {
    @Id
    @Setter(AccessLevel.PROTECTED)
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @NotNull(message = "Дата должна иметь значение")
    private Date date;
    @Min(value = 0)
    private Double cost;
    private RecordState state;

    @ManyToOne
    @JoinColumn(name = "production_id", referencedColumnName = "id")
    private Production production;

    @ManyToOne
    @JoinColumn(name = "room_id", referencedColumnName = "id")
    private Room room;

    @OneToMany(mappedBy = "record", orphanRemoval = true, cascade = CascadeType.ALL)
    private List<OrderEntity> orders;
}
