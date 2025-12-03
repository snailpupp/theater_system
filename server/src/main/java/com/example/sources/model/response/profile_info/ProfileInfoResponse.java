package com.example.sources.model.response.profile_info;

import com.example.sources.domain.entities.ProfileInfo;
import com.example.sources.model.response.account.AccountResponse;
import com.example.sources.model.response.order_entity.OrderEntityResponse;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.hibernate.Hibernate;

import java.util.List;
import java.util.stream.Collectors;

@Data
@AllArgsConstructor
public class ProfileInfoResponse {
    private Long id;
    private String surname;
    private String name;
    private String patronymic;
    private String telephone;

    private AccountResponse account;
    private List<OrderEntityResponse> orders;

    public ProfileInfoResponse(ProfileInfo object, boolean initOrders){
        this.id = object.getId();
        this.surname = object.getSurname();
        this.name = object.getName();
        this.patronymic = object.getPatronymic();
        this.telephone = object.getTelephone();

        Hibernate.initialize(object.getAccount());
        if(object.getAccount() != null)
            this.account = AccountResponse.convert(object.getAccount());

        if(initOrders){
            Hibernate.initialize(object.getOrders());
            if(object.getOrders() != null){
                this.orders = OrderEntityResponse.convert(object.getOrders(), true, false, true);
            }
        }
    }

    public static ProfileInfoResponse convert(ProfileInfo object) {
        return new ProfileInfoResponse(object, true);
    }

    public static List<ProfileInfoResponse> convert(List<ProfileInfo> objects) {
        return objects.stream()
                .map((object)-> new ProfileInfoResponse(object, true))
                .collect(Collectors.toList());
    }

    public static ProfileInfoResponse convert(ProfileInfo object, boolean initOrders) {
        return new ProfileInfoResponse(object, initOrders);
    }

    public static List<ProfileInfoResponse> convert(List<ProfileInfo> objects, boolean initOrders) {
        return objects.stream()
                .map((object)-> new ProfileInfoResponse(object, initOrders))
                .collect(Collectors.toList());
    }
}
