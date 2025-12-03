import "./style.css";
import { Container, Table, Col, Row, Button } from "react-bootstrap";
import { useState, useEffect } from 'react';
import { TextInput, SelectInput } from '../../components/ValidInputs/ValidInputs';
import { useValidState, isFilled } from '../../utils/validation';
import { findByAccountId } from '../../api/order';
import { getDateTime } from "../../utils/functions";
import { ContentContainer } from "../../components/ContentContainer/ContentContainer";
import { storage } from "../../config";
import CommentModal from "./components/CommentModal/CommentModal";

const sortParams = [
    { name: "Без сортировки", value: "", fn: (a, b) => { return 0; } },
    { name: "По названию постановки", value: "NAME", fn: (a, b) => { return a.record.production.name.toLowerCase().localeCompare(b.record.production.name.toLowerCase()); } },
    { name: "По дате", value: "DATE", fn: (a, b) => { return new Date(a.record.date) - new Date(b.record.date); } },
    { name: "По количеству мест", value: "PLACES", fn: (a, b) => { return (a.count) - (b.count); } },
    { name: "По стоимости", value: "COST", fn: (a, b) => { return (a.cost) - (b.cost); } },
]

function HistoryPage() {
    const [objects, setObjects] = useState(null);
    const [filtered, setFiltered] = useState([]);

    const search = useValidState('', 'Поиск', []);
    const [sort, setSort] = useState("");
    const [isAscending, setAscending] = useState(true);

    const [selectedObject, setSelectedObject] = useState(null);
    const [isComment, setComment] = useState(false);

    const initializeObjects = async () => {
        const result = await findByAccountId(storage.getItem('id'));
        if (!!result.keyword) {
            alert(result.message);
        }
        else {
            setObjects(result.filter((obj) => { return obj.record.state === "DONE"; }));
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
                    object.record.production.name.toLowerCase().includes(search.value.toLowerCase()) ||
                    object.record.room.name.toLowerCase().includes(search.value.toLowerCase()) ||
                    getDateTime(object.record.date).toString().includes(search.value.toLowerCase()) ||
                    (object.count).toString().includes(search.value.toLowerCase()) ||
                    object.cost.toFixed(2).toString().includes(search.value.toLowerCase())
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

    const onComment = () => {
        setComment(true);
    }

    const onCloseModal = () => {
        setComment(false);
        setSelectedObject(null);

        initializeObjects();
    };

    return (
        <ContentContainer className="bg-image">
            <Container>
                <Row className="justify-content-between mt-3">
                    <Col className="col-auto">
                        <Row className="justify-content-start align-items-center">
                            <Col className="col-auto">
                                <p className='fs-3 text-white'>История:</p>
                            </Col>
                            <Col className="col-auto">
                                <Button className='btn-main' onClick={onComment} disabled={!selectedObject}>Комментарий</Button>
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
                {!!filtered && filtered.length !== 0 ? (
                    <Table striped bordered hover className="mt-3">
                        <thead>
                            <tr>
                                <th className="col-1">#</th>
                                <th className="col-2">Постановка</th>
                                <th className="col-2">Зал</th>
                                <th className="col-2">Время</th>
                                <th className="col-2">Количество мест</th>
                                <th className="col-1">Цена билета</th>
                                <th className="col-2">Отзыв</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((object, index) => {
                                return (
                                    <tr className={!!selectedObject && selectedObject.id === object.id ? "table-main" : ""} key={index} onClick={() => setSelectedObject(object)}>
                                        <td>{index + 1}</td>
                                        <td>{object.record.production.name}</td>
                                        <td>{object.record.room.name}</td>
                                        <td>{getDateTime(object.record.date)}</td>
                                        <td>{object.count}</td>
                                        <td>{object.record.cost}</td>
                                        <td style={{ whiteSpace: "pre-line" }}>{object.comment ? object.comment.text : "-"}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </Table>) :
                    (
                        <Row className="justify-content-center">
                            <Col className="col-auto">
                                <p className='fs-3 mt-3 text-white'>Список пуст</p>
                            </Col>
                        </Row>
                    )}
            </Container>
            {(isComment) && (<CommentModal object={selectedObject} onCloseModal={onCloseModal} />)}
        </ContentContainer>
    )
}

export default HistoryPage;