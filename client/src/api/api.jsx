import { API_BASE_URL, storage } from '../config';

export const fetchApi = async (authorized, method, url, body) => {
    try {
        let response = null;
        if (method === "GET") {
            response = await fetch(
                API_BASE_URL + url, {
                method: method,
                headers: authorized ? {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                } : {
                    "Content-Type": "application/json",
                },
            });
        }
        else {
            response = await fetch(
                API_BASE_URL + url, {
                method: method,
                headers: authorized ? {
                    "Content-Type": "application/json",
                    'Authorization': `Bearer ${storage.getItem('token')}`,
                } : {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(!!body ? body : {}),
            });
        }

        const responseData = await response.json();

        if (!!responseData.keyword) {
            console.error(responseData.message);
        }
        return responseData;
    } catch (error) {
        console.error(error);
    }
}

export const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch(API_BASE_URL + "file", {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${storage.getItem('token')}`
            },
            body: formData,
        });

        const responseData = await response.json();

        if (!!responseData.keyword) {
            console.error(responseData.message);
            return null;
        }

        return responseData.message;
    } catch (error) {
        console.error(error);
    }
}