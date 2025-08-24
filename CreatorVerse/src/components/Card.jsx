import React from 'react';
import { Link } from 'react-router-dom';

function Card({ creator }) {
    const { id, name, url, description, imageURL } = creator;

    return (
        <div>
            <div>
                <img src={imageURL} />
            </div>
            <h2>{name}</h2>
            <p>
                <a href={url} target='_blank' rel='noopener noreferrer'>
                    Visit Channel
                </a>
            </p>
            <p>{description}</p>
            <Link to={`/creator/${id}`}>View Details</Link>
        </div>
    );
}

export default Card;