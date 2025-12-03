import { fetchApi } from "./api";

const route = "room/";

export const create = async (name, capacity) => {
    return await fetchApi(true, "POST", route, { name, capacity });
}

export const findAll = async () => {
    return await fetchApi(false, "GET", route);
}

export const findById = async (id) => {
    return await fetchApi(false, "GET", route + id.toString());
}

export const update = async (id, name, capacity) => {
    return await fetchApi(true, "PUT", route, { id, name, capacity });
}

export const deleteById = async (id) => {
    return await fetchApi(true, "DELETE", route + id.toString());
}