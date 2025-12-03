import "./style.css";
import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ContentContainer } from '../../components/ContentContainer/ContentContainer';
import SecondaryNavigationBar from "../../components/SecondaryNavigationBar/SecondaryNavigationBar";
import GenresView from "./components/GenresView/GenresView";
import RoomsView from "./components/RoomsView/RoomsView";
import ClientsView from "./components/ClientsView/ClientsView";
import ProductionsView from "./components/ProductionsView/ProductionsView";
import RecordsView from "./components/RecordsView/RecordsView";
import HistoryView from "./components/HistoryView/HistoryView";

const views = new Map();
views.set("genres", { content: (<GenresView />), name: "Жанры" });
views.set("rooms", { content: (<RoomsView />), name: "Залы" });
views.set("clients", { content: (<ClientsView />), name: "Клиенты" });
views.set("productions", { content: (<ProductionsView />), name: "Постановки" });
views.set("records", { content: (<RecordsView />), name: "Показы" });
views.set("history", { content: (<HistoryView />), name: "История" });

function AdministrationPage() {
    const navigate = useNavigate();
    const { view } = useParams();

    useEffect(() => {
        if (!view || !views.has(view))
            navigate("/administration/genres");
    }, [view, navigate]);

    return !!view ? (
        <ContentContainer className="bg-image">
            <SecondaryNavigationBar views={views} setView={(key) => { navigate("/administration/" + key); }} activeView={view} />
            {views.get(view).content}
        </ContentContainer>
    ) : (
        <></>
    );
}

export default AdministrationPage;