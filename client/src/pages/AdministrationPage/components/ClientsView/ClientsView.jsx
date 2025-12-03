import "./style.css";
import { Container, Table, Col, Row, Button } from "react-bootstrap";
import { useState, useEffect } from 'react';
import { TextInput, SelectInput } from '../../../../components/ValidInputs/ValidInputs';
import { useValidState, isFilled } from '../../../../utils/validation';
import { getCredentials } from '../../../../utils/functions';
import { findAll } from '../../../../api/profile';
import { changeActive } from '../../../../api/account';

const sortParams = [
    { name: "Без сортировки", value: "", fn: (a, b) => { return 0; } },
    { name: "По электронной почте", value: "USERNAME", fn: (a, b) => { return a.account.username.toLowerCase().localeCompare(b.account.username.toLowerCase()); } },
    { name: "По ФИО", value: "CREDENTIALS", fn: (a, b) => { return getCredentials(a).toLowerCase().localeCompare(getCredentials(b).toLowerCase()); } },
    { name: "По номеру телефона", value: "TELEPHONE", fn: (a, b) => { return (a.telephone ? a.telephone : "").toLowerCase().localeCompare((b.telephone ? b.telephone : "").toLowerCase()); } },
]

function ClientsView() {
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
                    object.account.username.toLowerCase().includes(search.value.toLowerCase()) ||
                    getCredentials(object).toLowerCase().includes(search.value.toLowerCase()) ||
                    (object.telephone && object.telephone.toLowerCase().includes(search.value.toLowerCase()))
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

    const onBan = async () => {
        const result = await changeActive(selectedObject.account.id);
        if (!!result.keyword) {
            if (result.keyword === "ID") {
                alert(result.message);
            }
            else {
                alert(result.message);
            }
        }
        else {
            setSelectedObject(null);
            initializeObjects();
        }
    }

    return (
        <Container>
            <Row className="justify-content-between mt-3">
                <Col className="col-auto">
                    <Row className="justify-content-start align-items-center">
                        <Col className="col-auto">
                            <p className='fs-3 text-white'>Клиенты:</p>
                        </Col>
                        <Col className="col-auto">
                            <Button className='btn-main' onClick={onBan} disabled={!selectedObject || !selectedObject.account.isActive}>Заблокировать</Button>
                        </Col>
                        <Col className="col-auto">
                            <Button className='btn-main' onClick={onBan} disabled={!selectedObject || selectedObject.account.isActive}>Разблокировать</Button>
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
                            <th className="col-2">Почта</th>
                            <th className="col-2">ФИО</th>
                            <th className="col-2">Телефон</th>
                            <th className="col-1">Статус</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((object, index) => {
                            return (
                                <tr className={!!selectedObject && selectedObject.id === object.id ? "table-main" : ""} key={index} onClick={() => setSelectedObject(object)}>
                                    <td>{index + 1}</td>
                                    <td>{object.account.username}</td>
                                    <td>{getCredentials(object)}</td>
                                    <td>{object.telephone}</td>
                                    <td>{object.account.isActive ? "" : "Заблокирован"}</td>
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
    )
}

export default ClientsView;