import React, { useState } from "react";
import CommentList from "./CommentList";
import CommentForm from "./CommentForm";

export default function PostView() {
    const [comments, setComments] = useState([
        { id: 1, text: "Great post!", user: "Alice", upvotes: 2, created_at: new Date(), parent_id: null },
        { id: 2, text: "Thanks!", user: "Bob", upvotes: 1, created_at: new Date(), parent_id: 1 },
    ]);

    const handleAdd = (text, parent_id = null) => {
        const newComment = {
            id: Date.now(),
            text,
            user: "You",
            upvotes: 0,
            created_at: new Date(),
            parent_id,
        };
        setComments([...comments, newComment]);
    };

    return (
        <div className="container"  >
            <h2>Inter IIT Dev Post</h2>
            <p>This is a demo post for nested comments.</p>

            <h3>Comments</h3>
            <CommentForm onSubmit={handleAdd} />
            <CommentList comments={comments} onReply={handleAdd} />
        </div>
    );
}