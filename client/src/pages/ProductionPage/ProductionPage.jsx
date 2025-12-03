import './style.css';
import { ContentContainer } from '../../components/ContentContainer/ContentContainer';
import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import { findById } from '../../api/production';
import { deleteById } from '../../api/comment';
import { API_BASE_URL, storage } from '../../config';
import { getCredentials, getDate } from '../../utils/functions';

function ProductionPage() {
    const { id } = useParams();

    const [object, setObject] = useState(null);
    const [loading, setLoading] = useState(true);

    const initializeObject = async () => {
        setLoading(true);

        const result = await findById(id);

        if (!!result.keyword) {
            alert(result.message);
        }
        else {
            setObject(result);
        }

        setLoading(false);
    }

    useEffect(() => {
        if (id)
            initializeObject();
    }, [id]);

    const onDelete = async (id) => {
        const result = await deleteById(id);
                if (!!result.keyword) {
                    if (result.keyword === "ID") {
                        alert(result.message);
                    }
                    else {
                        alert(result.message);
                    }
                }
                else {
                    initializeObject();
                }
    }

    if (loading) {
        return (
            <ContentContainer className='bg-image'>
                <div className="page-center">
                    <h3 className='text-white'>Загрузка...</h3>
                </div>
            </ContentContainer>
        );
    }

    if (!object) {
        return (
            <ContentContainer className='bg-image'>
                <div className="page-center">
                    <h3 className='text-white'>Постановка не найдена</h3>
                </div>
            </ContentContainer>
        );
    }

    return (
        <ContentContainer className='bg-image'>
            <div className="production-wrapper">

                {/* Изображение */}
                <div className="production-image-block">
                    <img
                        className="production-image"
                        src={API_BASE_URL + "file/" + object.image}
                        alt={object.name}
                    />
                </div>

                {/* Основная информация */}
                <div className="production-info">

                    <h2 className="production-title">{object.name}</h2>

                    <div className="production-field">
                        <span className="production-label">Жанр:</span>
                        <span>{object.genre.name}</span>
                    </div>

                    <div className="production-field">
                        <span className="production-label">Автор:</span>
                        <span>{object.author}</span>
                    </div>

                    <div className="production-field">
                        <span className="production-label">Длительность:</span>
                        <span>{object.duration} мин.</span>
                    </div>

                    <div className="production-field">
                        <span className="production-label">Антракт:</span>
                        <span>{object.includeIntermission ? "Есть" : "Нет"}</span>
                    </div>

                    <hr className="separator" />

                    <div className="production-description">
                        <h4>Описание</h4>
                        <p style={{ whiteSpace: "pre-line" }}>{object.description}</p>
                    </div>

                    <div className="production-description">
                        <h4>Актеры</h4>
                        <p style={{ whiteSpace: "pre-line" }}>{object.actors}</p>
                    </div>
                    {/* Комментарии пользователей */}
                    {object.records && object.records.length > 0 && (
                        <div className="production-comments">
                            <h3 className="comments-title">Комментарии зрителей</h3>

                            {object.records
                                .flatMap(r => r.orders)     // берём все orders
                                .filter(o => o.comment)     // только с комментариями
                                .map((o) => (
                                    <div key={o.comment.id} className="comment-card">

                                        <div className="comment-header">
                                            <div className="comment-author">
                                                {o.profile ? getCredentials(o.profile) : "Неизвестный пользователь"}
                                            </div>

                                            <div className="comment-date">
                                                {getDate(o.comment.date)}
                                            </div>
                                        </div>

                                        <div className="comment-text">
                                            {o.comment.text}
                                        </div>

                                        {storage.getItem('role') === "ADMIN" && (
                                            <button
                                                className="comment-delete-btn"
                                                onClick={() => onDelete(o.comment.id)}>
                                                Удалить
                                            </button>
                                        )}

                                    </div>
                                ))
                            }
                        </div>
                    )}

                </div>
            </div>
        </ContentContainer>
    );
}

export default ProductionPage;
