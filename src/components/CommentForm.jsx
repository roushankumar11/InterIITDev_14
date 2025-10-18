import React, { useState } from "react";

export default function CommentForm({ onSubmit }) {
    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onSubmit(text);
        setText("");
    };

    return (
        <form onSubmit={handleSubmit} className="comment-form">
            <textarea
                placeholder="Write a comment..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">Post</button>
        </form>
    );
}