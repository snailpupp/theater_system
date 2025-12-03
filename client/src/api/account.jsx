
import { fetchApi } from "./api";

const route = "account/";

export const signIn = async (username, password) => {
    return await fetchApi(false, "POST", route + "sign-in", { username, password });
}

export const signUp = async (username, password) => {
    return await fetchApi(false, "POST", route + "sign-up", { username, password });
}

export const checkKey = async (username, password, registrationKey) => {
    return await fetchApi(false, "POST", route + "check-key", { username, password, registrationKey});
}

export const changeActive = async (id) => {
    return await fetchApi(true, "PUT", route + id.toString(), {});
}

export const changePassword = async (oldPassword, newPassword) => {
    return await fetchApi(true, "PUT", route + "change-password", {oldPassword, newPassword});
}