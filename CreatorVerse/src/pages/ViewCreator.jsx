import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../client';

export default function ViewCreator() {
    const { id } = useParams();
    const [ creator, setCreator ] = useState(null);
    const [ loading, setLoading ] = useState(true);
    const [ errorMsg, setErrorMsg ] = useState("");

    useEffect(() => {
        const fetchCreator = async () => {
            setLoading(true);
            setErrorMsg("");
        

        const { data, error } = await supabase
            .from("creators")
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            console.error(error);
            setErrorMsg("Could not load creator.")
            setCreator(null);
        } else {
            setCreator(data);
        }

        setLoading(false);
        };
        if (id) fetchCreator();
    }, [id])

    if (loading) return <div>Loading</div>
    if (errorMsg) return <div>{errorMsg}</div>
    if (!creator) return <div>Not Found</div>

    const { name, url, description, imageURL } = creator;
    return (
        <div>
            <header>
                <h1>{name}</h1>
                <div>
                    <Link to={`/edit/${id}`}>Edit</Link>
                    <Link to="/">Back</Link>
                </div>
            </header>

            { imageURL ? (
                <img 
                    src={imageURL}
                    alt={name}
                />
            ) : null}

            <p>
                <strong>CHannel/Page:</strong>{" "}
                <a href={url} target='_blank' rel='noopener noreferrer'>{url}</a>
            </p>

            <p><strong>Description:</strong>{description || "No description provided."}</p>
        </div>
    )
}