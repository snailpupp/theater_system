import "./style.css";
import { Button } from "react-bootstrap";
import { useState, useEffect, useCallback } from 'react';
import { storage } from '../../config';
import { TextInput } from '../../components/ValidInputs/ValidInputs';
import { ContentContainer } from '../../components/ContentContainer/ContentContainer';
import { useValidState, isFilled, isTelephone } from '../../utils/validation';
import { findByAccountId, update } from '../../api/profile';

function AccountPage() {
    const surname = useValidState('', 'Фамилия', [
        { fn: isFilled, message: 'Ввод фамилии обязателен!' },
    ]);
    const name = useValidState('', 'Имя', [
        { fn: isFilled, message: 'Ввод имени обязателен!' },
    ]);
    const patronymic = useValidState('', 'Отчество', [
        { fn: isFilled, message: 'Ввод отчества обязателен!' },
    ]);
    const telephone = useValidState('', 'Телефон', [
        { fn: isFilled, message: 'Ввод телефона обязателен!' },
        { fn: isTelephone, message: 'Некорректный ввод телефона!' },
    ]);

    const [id, setId] = useState(null);

    const initProfile = useCallback(async () => {
        const result = await findByAccountId(storage.getItem("id"));
        if (!!result.keyword) {
            alert("Произошла ошибка инициализации профиля!");
        } else {
            setId(result.id);

            surname.setValue(result.surname ? result.surname : "");
            name.setValue(result.name ? result.name : "");
            patronymic.setValue(result.patronymic ? result.patronymic : "");
            telephone.setValue(result.telephone ? result.telephone : "");
        }
    }, [
        setId
    ]);

    useEffect(() => {
        initProfile();
    }, [initProfile]);

    const onSave = async () => {
        if (!surname.validate())
            return;
        if (!name.validate())
            return;
        if (!patronymic.validate())
            return;
        if (!telephone.validate())
            return;

        const result = await update(id, surname.value, name.value, patronymic.value, telephone.value);
        if (!!result.keyword) {
            if (result.keyword === "ID") {
                alert("Произошла ошибка инициализации профиля!");
            }
            else {
                alert(result.message);
            }
        }
        else {
            alert("Данные успешно сохранены!");
        }
    }

    return (
        <ContentContainer className='bg-image'>
            <div className='bg-main central-form-container self-horizontal-center padding-x-20 padding-y-20' style={{ '--ec-main-bg-opacity': "0.5" }}>
                <div className='container-row justify-content-center'>
                    <p className='fs-3 text-white'>Профиль</p>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="text" value={surname} onBlur={() => surname.validate()} placeholder="surname" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="text" value={name} onBlur={() => name.validate()} placeholder="name" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="text" value={patronymic} onBlur={() => patronymic.validate()} placeholder="patronymic" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="tel" value={telephone} onBlur={() => telephone.validate()} placeholder="+375331234567" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-10'>
                    <div className='container-col-40'>
                        <Button className='btn-main btn-lg w-100' onClick={onSave} disabled={!id}>Сохранить</Button>
                    </div>
                </div>
            </div>
        </ContentContainer>
    );
}

export default AccountPage;