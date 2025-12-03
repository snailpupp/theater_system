import { fetchApi } from "./api";

const route = "profile-info/";

export const findAll = async () => {
    return await fetchApi(true, "GET", route);
}

export const findById = async (id) => {
    return await fetchApi(true, "GET", route + id.toString());
}

export const findByAccountId = async (id) => {
    return await fetchApi(true, "GET", route + "account/" + id.toString());
}

export const update = async (id, surname, name, patronymic, telephone) => {
    return await fetchApi(true, "PUT", route, { id, surname, name, patronymic, telephone});
}