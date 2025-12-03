package com.example.sources.service;

import com.example.sources.domain.entities.Account;
import com.example.sources.domain.entities.ProfileInfo;
import com.example.sources.model.request.profile_info.UpdateProfileInfoRequest;
import com.example.sources.repo.ProfileInfoRepo;
import com.example.sources.utils.exception.ProfileInfoNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProfileInfoService {
    private final ProfileInfoRepo entityRepo;

    public ProfileInfoService(ProfileInfoRepo entityRepo) {
        this.entityRepo = entityRepo;
    }

    public ProfileInfo create(Account account) {
        ProfileInfo profileInfo = ProfileInfo.builder()
                .account(account)
                .build();

        return entityRepo.save(profileInfo);
    }

    public List<ProfileInfo> findAll(){
        return entityRepo.findAll();
    }

    public ProfileInfo findById(Long id) throws ProfileInfoNotFoundException {
        return entityRepo.findById(id).orElseThrow(() -> new ProfileInfoNotFoundException("id = " + id, "ID"));
    }

    public ProfileInfo findByAccountId(Long id) throws ProfileInfoNotFoundException {
        return entityRepo.findByAccount_Id(id).orElseThrow(() -> new ProfileInfoNotFoundException("accountId = " + id, "ACCOUNT_ID"));
    }

    public ProfileInfo update(UpdateProfileInfoRequest request) throws ProfileInfoNotFoundException {
        ProfileInfo obj = this.findById(request.getId());

        obj.setSurname(request.getSurname());
        obj.setName(request.getName());
        obj.setPatronymic(request.getPatronymic());;
        obj.setTelephone(request.getTelephone());

        return entityRepo.save(obj);
    }
}
