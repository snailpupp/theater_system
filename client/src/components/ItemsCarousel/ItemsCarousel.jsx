import './style.css'
import { Row, Carousel } from "react-bootstrap";
import { useState, useEffect } from 'react';

const ItemsCarousel = ({items, createContent, sliceSize}) => {
    const [grouped, setGrouped] = useState([]);

    useEffect(() => {
        let newGrouped = [];

        if (items && items.length !== 0) {
            for (let i = 0; i < items.length; i += sliceSize) {
                newGrouped.push(items.slice(i, i + sliceSize));
            }
        }

        setGrouped(newGrouped);
    }, [items]);

    return (
        <Carousel>
            {grouped.map((group, index) => (
                <Carousel.Item key={index}>
                    <Row className="justify-content-center">
                        {group.map((item, idx) => {
                            return createContent(item);
                        })}
                    </Row>
                </Carousel.Item>
            ))}
        </Carousel>
    );
}

export default ItemsCarousel;