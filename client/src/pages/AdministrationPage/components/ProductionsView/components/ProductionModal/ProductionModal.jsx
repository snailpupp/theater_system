import "./style.css";
import { Button, Modal, Image, Form } from 'react-bootstrap';
import { TextInput, TextAreaInput, ImageInput, SelectValidInput } from '../../../../../../components/ValidInputs/ValidInputs';
import { useValidState, useValidListState, useValidImageState, isFilled, isInteger } from '../../../../../../utils/validation';
import { create, update } from '../../../../../../api/production';
import { uploadFile } from '../../../../../../api/api';
import { useState, useEffect } from "react";
import { findAll } from "../../../../../../api/genre";

function ProductionModal({ object, onCloseModal }) {
    const image = useValidImageState(object ? object.image : null, 'Изображение', "Выберите изображение!");

    const genres = useValidListState(null, "Жанр", "Выберите жанр!", []);

    const name = useValidState(object ? object.name : '', 'Название', [
        { fn: isFilled, message: 'Ввод названия обязателен!' },
    ]);
    const author = useValidState(object ? object.author : '', 'Автор', [
        { fn: isFilled, message: 'Ввод автора обязателен!' },
    ]);
    const description = useValidState(object ? object.description : '', 'Описание', [
        { fn: isFilled, message: 'Ввод описания обязателен!' },
    ]);
    const actors = useValidState(object ? object.description : '', 'Описание актеров', [
        { fn: isFilled, message: 'Ввод описания актеров обязателен!' },
    ]);
    const duration = useValidState(object ? object.author : '', 'Длительность (мин.)', [
        { fn: isFilled, message: 'Ввод длительности обязателен!' },
        { fn: isInteger, message: 'Ввод длительности некорректен!' },
        { fn: (val) => { return val > 0; }, message: 'Ввод длительности некорректен!' },
    ]);
    const [includeIntermission, setIncludeIntermission] = useState(object ? object.includeIntermission : false);

    const initializeGenres = async () => {
        const result = await findAll();
        if (!!result.keyword) {
            alert(result.message);
        }
        else {
            var newGenres = [{ value: null, name: "-", disabled: true }];
            for (let i of result) {
                newGenres.push({ value: i.id, name: i.name, disabled: false });
            }
            genres.setValues(newGenres);
        }
    }

    useEffect(() => {
        initializeGenres();
    }, []);

    const onSave = async () => {
        if (!image.validate())
            return;
        if (!genres.validate())
            return;
        if (!name.validate())
            return;
        if (!author.validate())
            return;
        if (!description.validate())
            return;
        if (!actors.validate())
            return;
        if (!duration.validate())
            return;

        const imageValue = image.isEdited ? await uploadFile(image.getValue()) : image.getValue();

        const result = await (object ? update(object.id, genres.value, name.value, author.value, description.value, actors.value, duration.value, includeIntermission, imageValue) : create(genres.value, name.value, author.value, description.value, actors.value, duration.value, includeIntermission, imageValue));
        if (!!result.keyword) {
            if (result.keyword === "ID") {
                name.setIsValid(false);
                name.setLabel("Запись уже удалена!");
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
                        <Image src={image.value} style={{ width: '460px', height: '200px' }} alt="Изображение" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <SelectValidInput value={genres} placeholder="genre" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <ImageInput value={image} placeholder="image" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="text" value={name} onBlur={() => name.validate()} placeholder="name" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="text" value={author} onBlur={() => author.validate()} placeholder="author" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextAreaInput height={200} value={description} onBlur={() => description.validate()} placeholder="description" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextAreaInput height={200} value={actors} onBlur={() => actors.validate()} placeholder="actors" />
                    </div>
                </div>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextInput type="text" value={duration} onBlur={() => duration.validate()} placeholder="duration" />
                    </div>
                </div>
                <div className='container-row justify-content-start margin-b-10'>
                    <div>
                        <Form.Check type="checkbox" className="text-main" checked={includeIntermission} onChange={() => { setIncludeIntermission(!includeIntermission) }} label="Есть антракт" />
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

export default ProductionModal;