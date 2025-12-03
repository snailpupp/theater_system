import "./style.css";
import Splitter from "../../components/Splitter/Splitter";
import { Navbar, Nav } from 'react-bootstrap';

function AdministrationNavigationBar({ setView, views, activeView }) {
    return (
        <div>
            <Navbar className="fw-bold bg-white">
                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="nav-link">
                        {[...views.keys()].map((key) => (
                            <Nav.Link onClick={() => setView(key)} className={key === activeView ? "disabled" : ""}>
                                {views.get(key).name}
                            </Nav.Link>
                        ))}
                    </Nav>
                </Navbar.Collapse>
            </Navbar>
            <Splitter />
        </div>
    );
}

export default AdministrationNavigationBar;