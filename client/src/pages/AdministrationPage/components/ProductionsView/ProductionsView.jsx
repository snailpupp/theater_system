import "./style.css";
import { Container, Col, Row, Button } from "react-bootstrap";
import { useState, useEffect } from 'react';
import { TextInput, SelectInput } from '../../../../components/ValidInputs/ValidInputs';
import { useValidState, isFilled } from '../../../../utils/validation';
import { findAll, deleteById } from '../../../../api/production';
import ProductionModal from "./components/ProductionModal/ProductionModal";
import RecordModal from "./components/RecordModal/RecordModal";
import { API_BASE_URL } from "../../../../config";
import { useNavigate } from "react-router-dom";

const sortParams = [
    { name: "Без сортировки", value: "", fn: (a, b) => { return 0; } },
    { name: "По названию", value: "NAME", fn: (a, b) => { return a.name.toLowerCase().localeCompare(b.name.toLowerCase()); } },
    { name: "По автору", value: "AUTHOR", fn: (a, b) => { return a.author.toLowerCase().localeCompare(b.author.toLowerCase()); } },
    { name: "По жанру", value: "GENRE", fn: (a, b) => { return a.genre.name.toLowerCase().localeCompare(b.genre.name.toLowerCase()); } },
]

const sliceCount = 5;

function ProductionsView() {
    const navigate = useNavigate();

    const [objects, setObjects] = useState(null);
    const [filtered, setFiltered] = useState([]);
    const [sliced, setSliced] = useState([]);

    const search = useValidState('', 'Поиск', []);
    const [sort, setSort] = useState("");
    const [isAscending, setAscending] = useState(true);

    const [selectedObject, setSelectedObject] = useState(null);
    const [isAdd, setAdd] = useState(false);
    const [isEdit, setEdit] = useState(false);
    const [isRecord, setRecord] = useState(false);

    const initializeObjects = async () => {
        const result = await findAll();
        if (!!result.keyword) {
            alert(result.message);
        }
        else {
            setObjects(result);
        }
    }

    useEffect(() => {
        initializeObjects();
    }, []);

    useEffect(() => {
        let newFiltered = [];

        if (!!objects && objects.length) {
            newFiltered = objects.filter((object) => {
                return !isFilled(search.value) ||
                    object.name.toLowerCase().includes(search.value.toLowerCase()) ||
                    object.author.toLowerCase().includes(search.value.toLowerCase()) ||
                    object.description.toLowerCase().includes(search.value.toLowerCase())
            })

            if (newFiltered.length) {
                for (let sortParam of sortParams) {
                    if (sortParam.value === sort) {
                        newFiltered = newFiltered.sort((a, b) => {
                            const result = sortParam.fn(a, b);
                            return isAscending ? result : -result;
                        });
                        break;
                    }
                }
            }
        }

        setFiltered(newFiltered);
    }, [objects, sort, isAscending, search.value]);

    useEffect(() => {
        let newSliced = [];

        if (filtered && filtered.length !== 0) {
            for (let i = 0; i < filtered.length; i += sliceCount) {
                newSliced.push(filtered.slice(i, i + sliceCount));
            }
        }

        setSliced(newSliced);
    }, [filtered]);

    const onAdd = () => {
        setSelectedObject(null);
        setAdd(true);
    }

    const onEdit = () => {
        setEdit(true);
    }

    const onDelete = async () => {
        const result = await deleteById(selectedObject.id);
        if (!!result.keyword) {
            if (result.keyword === "ID") {
                alert(result.message);
            }
            else {
                alert(result.message);
            }
        }
        else {
            initializeObjects();
        }
    }

    const onBrowse = async () => {
        navigate("/production/" + selectedObject.id);
    }

    const onRecord = () => {
        setRecord(true);
    }

    const onCloseModal = () => {
        setAdd(false);
        setEdit(false);
        setRecord(false);
        setSelectedObject(null);

        initializeObjects();
    };

    return (
        <Container>
            <Row className="justify-content-between mt-3">
                <Col className="col-auto">
                    <Row className="justify-content-start align-items-center">
                        <Col className="col-auto">
                            <Button className='btn-main' onClick={onAdd}>Добавить</Button>
                        </Col>
                        <Col className="col-auto">
                            <Button className='btn-main' onClick={onEdit} disabled={!selectedObject}>Изменить</Button>
                        </Col>
                        <Col className="col-auto">
                            <Button className='btn-main' onClick={onDelete} disabled={!selectedObject}>Удалить</Button>
                        </Col>
                        <Col className="col-auto">
                            <Button className='btn-main' onClick={onBrowse} disabled={!selectedObject}>Подробнее</Button>
                        </Col>
                        <Col className="col-auto">
                            <Button className='btn-main' onClick={onRecord} disabled={!selectedObject}>Назначить</Button>
                        </Col>
                    </Row>
                </Col>
                <Col className="col-auto">
                    <Row className="justify-content-end align-items-center">
                        <Col className="w-250-px">
                            <SelectInput label="Сортировка" selectedValue={sort} setSelected={setSort} values={sortParams} placeholder="sort" />
                        </Col>
                        <Col className="col-auto">
                            <Button className='btn-main' onClick={() => setAscending(!isAscending)}>
                                {isAscending ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-arrow-down" viewBox="0 0 16 16">
                                        <path fill-rule="evenodd" d="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-arrow-up" viewBox="0 0 16 16">
                                        <path fill-rule="evenodd" d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5" />
                                    </svg>
                                )}
                            </Button>
                        </Col>
                        <Col className="w-250-px">
                            <TextInput type="text" value={search} onBlur={() => search.validate()} placeholder="search" />
                        </Col>
                    </Row>
                </Col>
            </Row>
            {!!sliced && sliced.length !== 0 ? (
                sliced.map((group, index) => (
                    <div className="container-row justify-content-start mt-3 mb-3">
                        {group.map((item, idx) => (
                            <div className={"container-item rounded-1 bg-white me-2 padding-5 border-2 border" + (selectedObject && selectedObject.id === item.id ? " border-main" : " border-white clickable")} onClick={() => { setSelectedObject(item); }}>
                                <div className="container-item-image justify-content-start align-text-bottom" style={{
                                    backgroundImage: item.image ? `url(${API_BASE_URL}file/${item.image})` : "none",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    backgroundRepeat: "no-repeat"
                                }}>
                                </div>
                                <div className="fs-5 fw-bold align-bottom text-main text-max-sized">{item.name}</div>
                                <div className="fs-5 fw-bold align-bottom text-main text-max-sized">{item.author}</div>
                                <p className="align-bottom text-main text-max-sized">{item.description}</p>
                            </div>
                        ))}
                    </div>
                ))) :
                (
                    <Row className="justify-content-center">
                        <Col className="col-auto">
                            <p className='fs-3 mt-3 text-white'>Список пуст</p>
                        </Col>
                    </Row>
                )}

            {(isAdd || isEdit) && (<ProductionModal object={selectedObject} onCloseModal={onCloseModal} />)}
            {(isRecord) && (<RecordModal object={selectedObject} onCloseModal={onCloseModal} />)}
        </Container>
    )
}

export default ProductionsView;