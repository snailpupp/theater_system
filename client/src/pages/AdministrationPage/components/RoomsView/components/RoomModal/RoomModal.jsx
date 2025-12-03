import "./style.css";
import { Button, Modal } from 'react-bootstrap';
import { TextInput } from '../../../../../../components/ValidInputs/ValidInputs';
import { useValidState, isFilled, isInteger } from '../../../../../../utils/validation';
import { create, update } from '../../../../../../api/room';

function RoomModal({ object, onCloseModal }) {
    const name = useValidState(object ? object.name : '', 'Название', [
        { fn: isFilled, message: 'Ввод названия обязателен!' },
    ]);
    const capacity = useValidState(object ? object.capacity : '', 'Количество мест', [
        { fn: isFilled, message: 'Ввод количества обязателен!' },
        { fn: isInteger, message: 'Ввод количества некорректен!' },
        { fn: (val) => { return val > 0; }, message: 'Ввод количества некорректен!' },
    ]);

    const onSave = async () => {
        if (!name.validate())
            return;
        if (!capacity.validate())
            return;

        const result = await (object ? update(object.id, name.value, capacity.value) : create(name.value, capacity.value));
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
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="text" value={capacity} onBlur={() => capacity.validate()} placeholder="capacity" />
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

export default RoomModal;