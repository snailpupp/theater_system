import './style.css';
import { Button } from 'react-bootstrap';
import { storage } from '../../config';
import { useNavigate } from "react-router-dom";
import { signIn } from '../../api/account';
import { TextInput } from '../../components/ValidInputs/ValidInputs';
import { ContentContainer } from '../../components/ContentContainer/ContentContainer';
import { useValidState, isFilled, isEmail } from '../../utils/validation';

function SignInPage() {
    const username = useValidState('', 'Электронная почта', [
        { fn: isFilled, message: 'Ввод почты обязателен!' },
        { fn: isEmail, message: 'Некорректный ввод почты!' },
    ]);
    const password = useValidState('', 'Пароль', [
        { fn: isFilled, message: 'Ввод пароля обязателен!' },
    ]);

    const navigate = useNavigate();

    const onSignUp = async () => {
        if (!username.validate())
            return;
        if (!password.validate())
            return;

        const result = await signIn(username.value, password.value);

        if (!!result.keyword) {
            if (result.keyword === "USERNAME") {
                username.setIsValid(false);
                username.setLabel("Аккаунта не существует!");
            }
            else if (result.keyword === "ACTIVE") {
                username.setIsValid(false);
                username.setLabel("Аккаунт заблокирован!");
            }
            else if (result.keyword === "PASSWORD") {
                password.setIsValid(false);
                password.setLabel("Неверный пароль!");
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
            navigate('/');
        }
    }

    return (
        <ContentContainer className='bg-image'>
            <div className='bg-main central-form-container self-horizontal-center padding-x-20 padding-y-20' style={{ '--ec-main-bg-opacity': "0.5" }}>
                <div className='container-row justify-content-center'>
                    <p className='fs-3 text-white'>Авторизация</p>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="email" value={username} onBlur={() => username.validate()} placeholder="name@example.com" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="password" value={password} onBlur={() => password.validate()} placeholder="password" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-10'>
                    <div className='container-col-40'>
                        <Button className='btn-main btn-lg w-100' onClick={onSignUp}>Вход</Button>
                    </div>
                </div>
                <div className='container-row justify-content-center'>
                    <div className='container-col-40 text-center'>
                        <a href="/sign-up" className='text-white'>Еще нет аккаунта?</a>
                    </div>
                </div>
            </div>
        </ContentContainer>
    );
}

export default SignInPage;