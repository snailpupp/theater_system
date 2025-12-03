import './style.css';
import { Button } from 'react-bootstrap';
import { storage } from '../../config';
import { useNavigate } from "react-router-dom";
import { signUp, checkKey } from '../../api/account';
import { TextInput } from '../../components/ValidInputs/ValidInputs';
import { ContentContainer } from '../../components/ContentContainer/ContentContainer';
import { useValidState, isFilled, isEmail } from '../../utils/validation';
import { useState } from 'react';

function SignUpPage() {
    const username = useValidState('', 'Электронная почта', [
        { fn: isFilled, message: 'Ввод почты обязателен!' },
        { fn: isEmail, message: 'Некорректный ввод почты!' },
    ]);
    const password = useValidState('', 'Пароль', [
        { fn: isFilled, message: 'Ввод пароля обязателен!' },
    ]);
    const repeat = useValidState('', 'Повтор пароля', [
        { fn: isFilled, message: 'Повтор пароля обязателен!' },
        { fn: (value) => { return value === password.value; }, message: 'Пароли должны совпадать!' },
    ]);
    const key = useValidState('', 'Ключ регистрации', [
        { fn: isFilled, message: 'Ввод ключа обязателен!' },
    ]);

    const [isChekcKey, setChekKey] = useState(false);

    const navigate = useNavigate();

    const onSignUp = async () => {
        if (!username.validate())
            return;
        if (!password.validate())
            return;
        if (!repeat.validate())
            return;

        const result = await signUp(username.value, password.value);

        if (!!result.keyword) {
            if (result.keyword === "USERNAME") {
                username.setIsValid(false);
                username.setLabel("Аккаунт уже существует!");
            }
            else {
                alert(result.message);
            }
        }
        else {
            setChekKey(true);
        }
    }

    const onCheckKey = async () => {
        if (!key.validate())
            return;

        const result = await checkKey(username.value, password.value, key.value);

        if (!!result.keyword) {
            if (result.keyword === "KEY") {
                key.setIsValid(false);
                key.setLabel("Неверный ключ!");
            }
            else {
                alert(result.message);
            }
        }
        else {
            storage.setItem('token', result.token);
            storage.setItem('id', result.id);
            storage.setItem('username', result.username);
            storage.setItem('role', result.role);
            window.dispatchEvent(new Event('storage'));
            navigate('/account');
        }
    }

    return (
        <ContentContainer className='bg-image'>
            <div className='bg-main central-form-container self-horizontal-center padding-x-20 padding-y-20' style={{ '--ec-main-bg-opacity': "0.5" }}>
                <div className='container-row justify-content-center'>
                    <p className='fs-3 text-white'>Регистрация</p>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="email" value={username} onBlur={() => username.validate()} placeholder="name@example.com" disabled={isChekcKey} />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="password" value={password} onBlur={() => password.validate()} placeholder="password" disabled={isChekcKey} />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="password" value={repeat} onBlur={() => repeat.validate()} placeholder="repeat" disabled={isChekcKey} />
                    </div>
                </div>
                {isChekcKey && (
                    <>
                        <div className='container-row justify-content-center margin-b-10'>
                            <div className='text-white'>Вам на почту был отправлен ключ регистрации.</div>
                            <div className='text-white'>Пожалуйста, введите его в поле ниже</div>
                        </div>
                        <div className='container-row justify-content-center margin-b-20'>
                            <div className='container-col'>
                                <TextInput type="text" value={key} onBlur={() => key.validate()} placeholder="key" />
                            </div>
                        </div>
                    </>
                )}
                <div className='container-row justify-content-center margin-b-10'>
                    <div className='container-col-40'>
                        <Button className='btn-main btn-lg w-100' onClick={isChekcKey ? onCheckKey : onSignUp}>Отправить</Button>
                    </div>
                </div>
                <div className='container-row justify-content-center'>
                    <div className='container-col-40 text-center'>
                        <a href="/sign-in" className='text-white'>Уже есть аккаунт?</a>
                    </div>
                </div>
            </div>
        </ContentContainer>
    );
}

export default SignUpPage;