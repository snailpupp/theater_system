import "./style.css";
import { Button, Modal } from 'react-bootstrap';
import { TextAreaInput } from '../../../../components/ValidInputs/ValidInputs';
import { useValidState, isFilled } from '../../../../utils/validation';
import { create, update } from '../../../../api/comment';

function CommentModal({ object, onCloseModal }) {
    const text = useValidState(object.comment ? object.comment.text : '', 'Описание', [
        { fn: isFilled, message: 'Ввод описания обязателен!' },
    ]);

    const onSave = async () => {
        if (!text.validate())
            return;

        const result = await (object.comment ? update(object.comment.id, text.value) : create(object.id, text.value));
        if (!!result.keyword) {
            if (result.keyword === "ID") {
                text.setIsValid(false);
                text.setLabel("Запись уже удалена!");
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
                <Modal.Title>{object.comment ? "Изменение" : "Добавление"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className='container-row justify-content-center margin-b-20'>
                    <div className='container-col'>
                        <TextAreaInput height={200} value={text} onBlur={() => text.validate()} placeholder="description" />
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

export default CommentModal;