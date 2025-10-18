import React from "react";
import Comment from "./Comment";

function buildTree(comments) {
    const map = new Map();
    const roots = [];

    comments.forEach((c) => {
        c.replies = [];
        map.set(c.id, c);
    });

    comments.forEach((c) => {
        if (c.parent_id) {
            const parent = map.get(c.parent_id);
            if (parent) parent.replies.push(c);
        } else {
            roots.push(c);
        }
    });

    return roots;
}

export default function CommentList({ comments, onReply }) {
    const nested = buildTree(comments);
    return (
        <div>
            {nested.map((c) => (
                <Comment key={c.id} comment={c} depth={0} onReply={onReply} />
            ))}
        </div>
    );
}