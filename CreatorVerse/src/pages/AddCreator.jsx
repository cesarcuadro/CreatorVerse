import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../client";

export default function AddCreator() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        url: "",
        description: "",
        imageURL: "",
    });

    const [ submitting, setSubmitting ] = useState(false);
    const [ errorMsg, setErrorMsg ] = useState("");

    const onChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({...f, [name]: value }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg("");

        if (!form.name.trim()) return setErrorMsg("Name is required");
        if (!form.url.trim()) return setErrorMsg("URL is required");

        try {
            setSubmitting(true);
        }
    }
    return (
        <div>
            <h2>Add Creator</h2>
        </div>
    )
}