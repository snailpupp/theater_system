import "./style.css";
import { Button } from "react-bootstrap";
import { TextInput } from '../../components/ValidInputs/ValidInputs';
import { ContentContainer } from '../../components/ContentContainer/ContentContainer';
import { useValidState, isFilled } from '../../utils/validation';
import { changePassword } from '../../api/account';

function ChangePasswordPage() {
    const oldPassword = useValidState('', 'Старый пароль', [
        { fn: isFilled, message: 'Ввод старого пароля обязателен!' },
    ]);
    const newPassword = useValidState('', 'Новый пароль', [
        { fn: isFilled, message: 'Ввод нового пароля обязателен!' },
        { fn: (value) => { return value !== oldPassword.value; }, message: 'Нельзя использовать старый пароль!' },
    ]);
    const repeat = useValidState('', 'Повтор нового пароля', [
        { fn: isFilled, message: 'Повтор нового пароля обязателен!' },
        { fn: (value) => { return value === newPassword.value; }, message: 'Пароли должны совпадать!' },
    ]);

    const onSave = async () => {
        if (!oldPassword.validate())
            return;
        if (!newPassword.validate())
            return;
        if (!repeat.validate())
            return;

        const result = await changePassword(oldPassword, newPassword);
        if (!!result.keyword) {
            if (result.keyword === "PASSWORD") {
                oldPassword.setIsValid(false);
                oldPassword.setLabel("Неверный пароль!");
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
                    <p className='fs-3 text-white'>Смена пароля</p>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="password" value={oldPassword} onBlur={() => oldPassword.validate()} placeholder="oldPassword" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="password" value={newPassword} onBlur={() => newPassword.validate()} placeholder="newPassword" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="password" value={repeat} onBlur={() => repeat.validate()} placeholder="repeat" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-10'>
                    <div className='container-col-40'>
                        <Button className='btn-main btn-lg w-100' onClick={onSave}>Сохранить</Button>
                    </div>
                </div>
            </div>
        </ContentContainer>
    );
}

export default ChangePasswordPage;