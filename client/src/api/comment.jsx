import { fetchApi } from "./api";

const route = "comment/";

export const create = async (orderId, text) => {
    return await fetchApi(true, "POST", route, { orderId, text });
}

export const findAll = async () => {
    return await fetchApi(false, "GET", route);
}

export const findByAccountId = async (id) => {
    return await fetchApi(true, "GET", route + "account/" + id.toString());
}

export const findById = async (id) => {
    return await fetchApi(false, "GET", route + id.toString());
}

export const update = async (id, text) => {
    return await fetchApi(true, "PUT", route, { id, text });
}

export const deleteById = async (id) => {
    return await fetchApi(true, "DELETE", route + id.toString());
}