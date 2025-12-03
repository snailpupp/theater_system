import { format } from "date-fns";

export const getCredentials = (profile) => {
    if (!profile || (!profile.surname && !profile.name && !profile.patronymic))
        return "Не указан";

    return (!profile.surname ? "" : profile.surname + " ") + (!profile.name ? "" : profile.name[0] + ".") + (!profile.patronymic ? "" : profile.patronymic[0] + ".");
}

export const getDate = (date) => {
    if(!date)
        return "Не указана";

    return format(new Date(date), "dd.MM.yyyy");
}

export const getDateTime = (date) => {
    if(!date)
        return "Не указана";

    return format(new Date(date), "hh:mm dd.MM.yyyy");
}