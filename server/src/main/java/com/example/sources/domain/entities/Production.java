package com.example.sources.domain.entities;

import lombok.*;

import javax.persistence.*;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import java.util.List;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "productions")
public class Production {
    @Id
    @Setter(AccessLevel.PROTECTED)
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @NotBlank(message = "Название не может быть пустым")
    private String name;
    @NotBlank(message = "Автор не может быть пустым")
    private String author;
    @NotBlank(message = "Описание не может быть пустым")
    @Column(length = 2000)
    private String description;
    @NotBlank(message = "Описание актеров не может быть пустым")
    @Column(length = 2000)
    private String actors;
    @Min(value = 1)
    private Integer duration;
    @NotNull(message = "Наличие антракта должно иметь значение")
    private Boolean includeIntermission;
    private String image;

    @ManyToOne
    @JoinColumn(name = "genre_id", referencedColumnName = "id")
    private Genre genre;

    @OneToMany(mappedBy = "production", orphanRemoval = true, cascade = CascadeType.ALL)
    private List<ProductionRecord> records;
}
