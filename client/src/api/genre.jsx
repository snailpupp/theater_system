import { fetchApi } from "./api";

const route = "genre/";

export const create = async (name) => {
    return await fetchApi(true, "POST", route, { id: null, name });
}

export const findAll = async () => {
    return await fetchApi(false, "GET", route);
}

export const findById = async (id) => {
    return await fetchApi(false, "GET", route + id.toString());
}

export const update = async (id, name) => {
    return await fetchApi(true, "PUT", route, { id, name });
}

export const deleteById = async (id) => {
    return await fetchApi(true, "DELETE", route + id.toString());
}