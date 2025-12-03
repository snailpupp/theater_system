import "./style.css";
import { Container, Table, Col, Row, Button } from "react-bootstrap";
import { useState, useEffect } from 'react';
import { TextInput, SelectInput } from '../../components/ValidInputs/ValidInputs';
import { useValidState, isFilled } from '../../utils/validation';
import { findAll } from '../../api/record';
import { create } from '../../api/order';
import { getDateTime } from "../../utils/functions";
import { ContentContainer } from "../../components/ContentContainer/ContentContainer";
import { storage } from "../../config";

const sortParams = [
    { name: "Без сортировки", value: "", fn: (a, b) => { return 0; } },
    { name: "По названию постановки", value: "NAME", fn: (a, b) => { return a.production.name.toLowerCase().localeCompare(b.production.name.toLowerCase()); } },
    { name: "По дате", value: "DATE", fn: (a, b) => { return new Date(a.date) - new Date(b.date); } },
    { name: "По количеству свободных мест", value: "PLACES", fn: (a, b) => { return (a.room.capacity - a.orders.reduce((sum, o) => sum + o.count, 0)) - (b.room.capacity - b.orders.reduce((sum, o) => sum + o.count, 0)); } },
    { name: "По стоимости", value: "COST", fn: (a, b) => { return (a.cost) - (b.cost); } },
]

function RecordsPage() {
    const [objects, setObjects] = useState(null);
    const [filtered, setFiltered] = useState([]);

    const search = useValidState('', 'Поиск', []);
    const [sort, setSort] = useState("");
    const [isAscending, setAscending] = useState(true);

    const [selectedObject, setSelectedObject] = useState(null);

    const initializeObjects = async () => {
        const result = await findAll();
        if (!!result.keyword) {
            alert(result.message);
        }
        else {
            setObjects(result.filter((obj) => { return obj.state === "NEW"; }));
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
                    object.production.name.toLowerCase().includes(search.value.toLowerCase()) ||
                    object.room.name.toLowerCase().includes(search.value.toLowerCase()) ||
                    getDateTime(object.date).toString().includes(search.value.toLowerCase()) ||
                    (object.room.capacity - object.orders.reduce((sum, o) => sum + o.count, 0)).toString().includes(search.value.toLowerCase()) ||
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

    const onOrder = async () => {
        const result = await create(selectedObject.id, storage.getItem("id"), 1);
        if (!!result.keyword) {
            if (result.keyword === "ID") {
                alert(result.message);
            }
            else {
                alert(result.message);
            }
        }
        else {
            alert("Бронь оформлена!");
            initializeObjects();
        }
    }

    return (
        <ContentContainer className="bg-image">
            <Container>
                <Row className="justify-content-between mt-3">
                    <Col className="col-auto">
                        <Row className="justify-content-start align-items-center">
                            <Col className="col-auto">
                                <p className='fs-3 text-white'>Афиша:</p>
                            </Col>
                            <Col className="col-auto">
                                <Button className='btn-main' onClick={onOrder} disabled={!selectedObject}>Забронировать</Button>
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
                                <th className="col-3">Постановка</th>
                                <th className="col-2">Зал</th>
                                <th className="col-2">Время</th>
                                <th className="col-2">Осталось мест</th>
                                <th className="col-2">Цена билета</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((object, index) => {
                                return (
                                    <tr className={!!selectedObject && selectedObject.id === object.id ? "table-main" : ""} key={index} onClick={() => setSelectedObject(object)}>
                                        <td>{index + 1}</td>
                                        <td>{object.production.name}</td>
                                        <td>{object.room.name}</td>
                                        <td>{getDateTime(object.date)}</td>
                                        <td>{object.room.capacity - object.orders.reduce((sum, o) => sum + o.count, 0)}</td>
                                        <td>{object.cost}</td>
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
        </ContentContainer>
    )
}

export default RecordsPage;