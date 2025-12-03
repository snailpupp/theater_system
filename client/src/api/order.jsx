import { fetchApi } from "./api";

const route = "order/";

export const create = async (recordId, accountId, count) => {
    return await fetchApi(true, "POST", route, { recordId, accountId, count });
}

export const findAll = async () => {
    return await fetchApi(true, "GET", route);
}

export const findByAccountId = async (id) => {
    return await fetchApi(true, "GET", route + "account/" + id.toString());
}

export const findById = async (id) => {
    return await fetchApi(true, "GET", route + id.toString());
}

export const update = async (id, count) => {
    return await fetchApi(true, "PUT", route, { id, count });
}

export const deleteById = async (id) => {
    return await fetchApi(true, "DELETE", route + id.toString());
}