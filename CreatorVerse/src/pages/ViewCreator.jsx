import { useParams, Link } from 'react-router-dom';

export default function ViewCreator() {
    const { id } = useParams();
    return (
        <div>
            <h2>Creator: {id}</h2>
            <Link to={`/edit/${id}`}>Edit</Link>
        </div>
    )
}