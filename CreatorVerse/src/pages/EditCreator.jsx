import { useParams } from "react-router-dom";

export default function EditCreator() {
    const { id } = useParams();
    return (
        <div>
            <h2>Edit Creator { id }</h2>
        </div>
    )
}