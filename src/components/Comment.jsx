import React, { useState } from "react";
import CommentForm from "./CommentForm";

export default function Comment({ comment, depth, onReply }) {
    const [showReply, setShowReply] = useState(false);
    const [collapsed, setCollapsed] = useState(false);
    const [upvotes, setUpvotes] = useState(comment.upvotes || 0);

    const handleUpvote = () => setUpvotes(upvotes + 1);

    return (
        <div className="comment" style={{ marginLeft: depth * 20 }}>
            <div className="comment-header">
                <strong>{comment.user || "Anonymous"}</strong> •{" "}
                {new Date(comment.created_at).toLocaleString()}
            </div>

            {!collapsed && <p className="comment-text">{comment.text}</p>}

            <div className="comment-actions">
                <button onClick={handleUpvote}>▲ {upvotes}</button>
                <button onClick={() => setShowReply(!showReply)}>Reply</button>
                <button onClick={() => setCollapsed(!collapsed)}>
                    {collapsed ? "Open" : "Collapse"}
                </button>
            </div>

            {showReply && (
                <CommentForm
                    onSubmit={(text) => {
                        onReply(text, comment.id);
                        setShowReply(false);
                    }}
                />
            )}

            {!collapsed &&
                comment.replies?.map((r) => (
                    <Comment key={r.id} comment={r} depth={depth + 1} onReply={onReply} />
                ))}
        </div>
    );
}