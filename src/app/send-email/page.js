"use client";
import { useState } from "react";

export default function SendEmailPage() {
    const [formData, setFormData] = useState({
        to: "",
        subject: "",
        text: "",
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("Sending...");

        const response = await fetch("/api/email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        const result = await response.json();
        setMessage(result.message || result.error);
    };

    return (
        <main>
            <h1>Send Email</h1>
            <form onSubmit={handleSubmit}>
                <input type="email" name="to" placeholder="Recipient Email" onChange={handleChange} required />
                <input type="text" name="subject" placeholder="Subject" onChange={handleChange} required />
                <textarea name="text" placeholder="Message" onChange={handleChange} required></textarea>
                <button type="submit">Send Email</button>
            </form>
            {message && <p>{message}</p>}
        </main>
    );
}