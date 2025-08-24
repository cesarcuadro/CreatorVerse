import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import { supabase } from '../client';
import Card from '../components/Card'

export default function ShowCreators() {
    const [ creators, setCreators ] = useState([]);
    const [ loading, setLoading ] = useState(true);
    const [ errorMsg, setErrorMsg ] = useState("");

    const fetchCreators = async() => {
        setLoading(true);
        setErrorMsg("");
    

        const query = supabase.from("creators").select("*");

        query.order?.("created_at", { ascending: false });

        const { data, error } = await query;

        if (error) {
            console.log(error);
            setErrorMsg("Failed to load creators.")
        } else {
            setCreators(data || [])
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCreators();

        //optional live updates
    });
    return (
        <div>
            <header>
                <h1>CreatorVerse</h1>
                <Link to="/add">+ Add Creator</Link>
            </header>
            
            {creators.length === 0 ? (
                <p>No creators yet. Click "Add Creator"</p>
            ): (
                <div>
                    {creators.map((c) => (
                        <Card key={c.id} creator={c} />
                    ))}
                </div>
            )}
        </div>
    );
}