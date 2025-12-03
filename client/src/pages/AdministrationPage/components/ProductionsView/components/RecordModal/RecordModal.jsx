import "./style.css";
import { Button, Modal } from 'react-bootstrap';
import { TextInput, SelectValidInput } from '../../../../../../components/ValidInputs/ValidInputs';
import { useValidState, useValidListState, isFilled, isDouble } from '../../../../../../utils/validation';
import { create } from '../../../../../../api/record';
import { useEffect } from "react";
import { findAll } from "../../../../../../api/room";

function RecordModal({ object, onCloseModal }) {
    const rooms = useValidListState(null, "Зал", "Выберите зал!", []);

    const date = useValidState('', 'Дата', [
        { fn: isFilled, message: 'Ввод даты обязателен!' },
        { fn: (val) => { return new Date(val) > new Date(); }, message: "Ввод даты некорректен!" }
    ]);
    const cost = useValidState('', 'Цена билета (руб.)', [
        { fn: isFilled, message: 'Ввод цены обязателен!' },
        { fn: isDouble, message: 'Ввод цены некорректен!' },
        { fn: (val) => { return val >= 0; }, message: 'Ввод цены некорректен!' },
    ]);

    const initializeRooms = async () => {
        const result = await findAll();
        if (!!result.keyword) {
            alert(result.message);
        }
        else {
            var newRooms = [{ value: null, name: "-", disabled: true }];
            for (let i of result) {
                newRooms.push({ value: i.id, name: i.name, disabled: false });
            }
            rooms.setValues(newRooms);
        }
    }

    useEffect(() => {
        initializeRooms();
    }, []);

    const onSave = async () => {
        if (!rooms.validate())
            return;
        if (!date.validate())
            return;
        if (!cost.validate())
            return;

        const result = await create(object.id, rooms.value, date.value, cost.value);
        if (!!result.keyword) {
            if (result.keyword === "ID") {
                rooms.setIsValid(false);
                rooms.setLabel("Запись уже удалена!");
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
                <Modal.Title>Добавление</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <SelectValidInput value={rooms} placeholder="room" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="datetime-local" value={date} onBlur={() => date.validate()} placeholder="date" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="text" value={cost} onBlur={() => cost.validate()} placeholder="cost" />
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

export default RecordModal;