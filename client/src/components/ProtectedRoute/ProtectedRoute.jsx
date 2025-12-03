import './style.css';
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { storage } from '../../config';

function ProtectedRoute({ children }) {
    const navigate = useNavigate();
    const id = storage.getItem("id");

    useEffect(() => {
        if (!id) {
            navigate("/sign-in");
        }
    }, [id]);

    return id ? children : null;
}

export default ProtectedRoute;