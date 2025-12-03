import { fetchApi } from "./api";

const route = "registration-key/";

export const create = async (username, role) => {
    return await fetchApi(true, "POST", route, { username, role });
}

export const findByRole = async (role) => {
    return await fetchApi(true, "GET", route + role);
}

export const deleteByUsername = async (username) => {
    return await fetchApi(true, "DELETE", route + username);
}