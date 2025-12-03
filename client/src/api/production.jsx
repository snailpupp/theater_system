import { fetchApi } from "./api";

const route = "production/";

export const create = async (genreId, name, author, description, actors, duration, includeIntermission, image) => {
    return await fetchApi(true, "POST", route, { genreId, name, author, description, actors, duration, includeIntermission, image });
}

export const findAll = async () => {
    return await fetchApi(false, "GET", route);
}

export const findById = async (id) => {
    return await fetchApi(false, "GET", route + id.toString());
}

export const update = async (id, genreId, name, author, description, actors, duration, includeIntermission, image) => {
    return await fetchApi(true, "PUT", route, { id, genreId, name, author, description, actors, duration, includeIntermission, image });
}

export const deleteById = async (id) => {
    return await fetchApi(true, "DELETE", route + id.toString());
}