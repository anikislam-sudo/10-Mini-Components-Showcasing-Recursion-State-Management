import React, { useState } from "react";
import { commentsData } from "../data/sampleData";
import classes from "../styles/NestedCommentViewer.module.css";

const Comment = ({ comment, depth = 0 }) => {
  const [showReplies, setShowReplies] = useState(false);

  return (
    <div className={classes.comment} style={{ marginLeft: `${depth * 20}px` }}>
      <div className={classes.commentHeader}>
        <span className={classes.author}>{comment.author}</span>
        <span className={classes.timestamp}>{comment.timestamp}</span>
      </div>
      <p className={classes.content}>{comment.content}</p>

      {comment.replies.length > 0 && (
        <button
          className={classes.toggleButton}
          onClick={() => setShowReplies(!showReplies)}
        >
          {showReplies ? "▼" : "▶"} {comment.replies.length} replies
        </button>
      )}

      {showReplies && comment.replies.length > 0 && (
        <div className={classes.replies}>
          {comment.replies.map((reply) => (
            <Comment key={reply.id} comment={reply} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

function NestedCommentViewer() {
  return (
    <div className={classes.container}>
      <h2 className={classes.title}>Nested Comment Viewer</h2>
      <div className={classes.commentsSection}>
        {commentsData.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}

export default NestedCommentViewer;
