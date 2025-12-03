import "./style.css";
import { Button, Modal } from 'react-bootstrap';
import { TextInput } from '../../../../../../components/ValidInputs/ValidInputs';
import { useValidState, isFilled } from '../../../../../../utils/validation';
import { create, update } from '../../../../../../api/genre';

function GenreModal({ object, onCloseModal }) {
    const name = useValidState(object ? object.name : '', 'Название', [
        { fn: isFilled, message: 'Ввод названия обязателен!' },
    ]);

    const onSave = async () => {
        if (!name.validate())
            return;

        const result = await (object ? update(object.id, name.value) : create(name.value));
        if (!!result.keyword) {
            if (result.keyword === "ID") {
                name.setIsValid(false);
                name.setLabel("Данная запись уже удалена!");
            }
            else {
                alert(result.message);
            }
        }
        else {
            onCloseModal();
        }
    }

    return (
        <Modal show="true" onHide={onCloseModal}>
            <Modal.Header closeButton>
                <Modal.Title>{object ? "Изменение" : "Добавление"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="text" value={name} onBlur={() => name.validate()} placeholder="name" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-10'>
                    <div className='container-col-40'>
                        <Button className='btn-main btn-lg w-100' onClick={onSave}>Сохранить</Button>
                    </div>
                </div>
            </Modal.Body>
        </Modal>
    );
}

export default GenreModal;