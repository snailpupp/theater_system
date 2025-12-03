import "./style.css";
import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { Navbar, Nav, NavDropdown } from 'react-bootstrap';
import { storage, COMPANY_NAME } from "../../config";

function NavigationBar() {
    const [role, setRole] = useState(storage.getItem('role'));

    const navigate = useNavigate();

    const onExit = () => {
        storage.removeItem('token');
        storage.removeItem('id');
        storage.removeItem('username');
        storage.removeItem('role');
        window.dispatchEvent(new Event('storage'));
        navigate('/');
    };

    useEffect(() => {
        const handleStorageChange = () => {
            const userRole = storage.getItem('role');
            setRole(userRole);
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const renderRoleRoutes = () => {
        if (role === "ADMIN")
            return (
                <>
                    <Nav.Link className="text-white" href="/administration">Администрирование</Nav.Link>
                </>
            )

        if (role === "USER")
            return (
                <>
                    <Nav.Link className="text-white" href="/records">Афиша</Nav.Link>
                    <Nav.Link className="text-white" href="/orders">Заказы</Nav.Link>
                    <Nav.Link className="text-white" href="/history">История</Nav.Link>
                </>
            )
        return (<></>);
    }

    const renderRoleSettings = () => {
        if (role === "ADMIN")
            return (
                <NavDropdown title="Аккаунт" style={{
                    "--bs-emphasis-color-rgb": "var(--ec-emphasis-color-rgb)",
                    "--bs-navbar-hover-color": "rgba(255, 255, 255, 1)",
                    "--bs-navbar-color": "rgba(255, 255, 255, 1)",
                    "--bs-nav-link-color": "rgba(255, 255, 255, 1)",
                    "--bs-nav-link-hover-color": "rgba(255, 255, 255, 1)",
                    "--bs-navbar-active-color": "rgba(255, 255, 255, 1)",
                }}>
                    <NavDropdown.Item href="/change-password">Смена пароля</NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item onClick={onExit}>
                        Выход
                    </NavDropdown.Item>
                </NavDropdown>
            )

        if (role === "USER")
            return (
                <NavDropdown title="Аккаунт" style={{
                    "--bs-emphasis-color-rgb": "var(--ec-emphasis-color-rgb)",
                    "--bs-navbar-hover-color": "rgba(255, 255, 255, 1)",
                    "--bs-navbar-color": "rgba(255, 255, 255, 1)",
                    "--bs-nav-link-color": "rgba(255, 255, 255, 1)",
                    "--bs-nav-link-hover-color": "rgba(255, 255, 255, 1)",
                    "--bs-navbar-active-color": "rgba(255, 255, 255, 1)",
                }}>
                    <NavDropdown.Item href="/account">Профиль</NavDropdown.Item>
                    <NavDropdown.Item href="/change-password">Смена пароля</NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item onClick={onExit}>
                        Выход
                    </NavDropdown.Item>
                </NavDropdown>
            )
        return (<></>);
    }

    return (
        <Navbar className="bg-main fw-bold">
            <Navbar.Brand className="fw-normal fs-3 text-white ms-3" href="/">{COMPANY_NAME}</Navbar.Brand>
            <Navbar.Collapse id="responsive-navbar-nav">
                <Nav className="nav-link">
                    <Nav.Link className="text-white" href="/catalog">Наши постановки</Nav.Link>
                    {renderRoleRoutes()}
                    {!!role && (renderRoleSettings())}
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    );
}

export default NavigationBar;