import { useState } from "react";
import { API_BASE_URL } from "../config";

export function useValidState(initialValue, label, validators = []) {
    const [value, setValue] = useState(initialValue);
    const [isValid, setIsValid] = useState(true);
    const [validationMessage, setValidationMessage] = useState(label);

    const validate = () => {
        for (const { fn, message } of validators) {
            if (!fn(value)) {
                setIsValid(false);
                setValidationMessage(message);
                return false;
            }
        }
        setIsValid(true);
        setValidationMessage(label);
        return true;
    };

    return {
        value,
        setValue,
        isValid,
        setIsValid,
        validate,
        label: validationMessage,
        setLabel: setValidationMessage
    };
}

export function useValidImageState(initialValue, label, errorLabel) {
    const [value, setValue] = useState(isFilled(initialValue) ? API_BASE_URL + "file/" + initialValue : null);
    const [file, setFile] = useState(null);
    const [isValid, setIsValid] = useState(true);
    const [isEdited, setIsEdited] = useState(false);
    const [validationMessage, setValidationMessage] = useState(label);

    const validate = () => {
        if (!value || (isEdited && !isImage(value))) {
            setIsValid(false);
            setValidationMessage(errorLabel);
            return false;
        }
        setIsValid(true);
        setValidationMessage(label);
        return true;
    };

    const onChangeImage = (targetFile) => {
        setIsEdited(true);
        setFile(targetFile);
        if (targetFile) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setValue(reader.result);
            };
            reader.readAsDataURL(targetFile);
        }
    };

    const getValue = () => { return isEdited ? file : initialValue };

    return {
        value,
        setValue: onChangeImage,
        getValue,
        isValid,
        setIsValid,
        validate,
        isEdited,
        label: validationMessage,
        setLabel: setValidationMessage
    };
}

export function useValidListState(initialValue, label, errorLabel, options) {
    const [value, setValue] = useState(initialValue);
    const [values, setValues] = useState(options);
    const [isValid, setIsValid] = useState(true);
    const [validationMessage, setValidationMessage] = useState(label);

    const validate = () => {
        for (const { val, disabled } of values) {
            if (value === val && disabled) {
                setIsValid(false);
                setValidationMessage(errorLabel);
                return false;
            }
        }
        setIsValid(true);
        setValidationMessage(label);
        return true;
    };

    return {
        value,
        setValue,
        values,
        setValues,
        isValid,
        setIsValid,
        validate,
        label: validationMessage,
        setLabel: setValidationMessage
    };
}

export const isFilled = (value) => {
    return value != null && value.toString().trim().length > 0;
};

export const isInteger = (value) => {
    return /^\d+$/.test(value);
}

export const isDouble = (value) => {
    return /^\d+(\.\d+)?$/.test(value);
}

export const isEmail = (value) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export const isTelephone = (value) => {
    return /^\+375\d{9}$/.test(value);
}

export const isFax = (value) => {
    return /^\+375\d{9}$/.test(value);
}

export const isImage = (file) => {
    return file.toString().startsWith('data:image/');
};

