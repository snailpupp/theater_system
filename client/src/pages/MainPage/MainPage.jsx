import './style.css';
import { useNavigate } from 'react-router-dom';
import { ContentContainer } from '../../components/ContentContainer/ContentContainer';
import { COMPANY_NAME, storage } from '../../config';
import { Button } from 'react-bootstrap';

function MainPage() {
    const navigate = useNavigate();

    return (
        <ContentContainer className="bg-image">
            <div className='container-row justify-content-center mt-5 mb-3'>
                <p className='fs-1 text-white fw-bold'>Приветствуем на сайте {COMPANY_NAME}</p>
            </div>
            {!storage.getItem("role") && (
                <div className="container-row justify-content-center mb-3">
                    <Button className='btn-main btn-lg' onClick={() => { navigate("/sign-in") }}>
                        Войти
                    </Button>
                </div>
            )}
        </ContentContainer>
    );
}

export default MainPage;