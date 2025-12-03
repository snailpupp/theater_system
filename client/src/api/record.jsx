import { fetchApi } from "./api";

const route = "record/";

export const create = async (productionId, roomId, date, cost) => {
    return await fetchApi(true, "POST", route, { productionId, roomId, date, cost });
}

export const findAll = async () => {
    return await fetchApi(false, "GET", route);
}

export const findById = async (id) => {
    return await fetchApi(false, "GET", route + id.toString());
}

export const update = async (id, state, date, cost) => {
    return await fetchApi(true, "PUT", route, { id, state, date, cost });
}

export const deleteById = async (id) => {
    return await fetchApi(true, "DELETE", route + id.toString());
}