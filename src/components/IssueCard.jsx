
import React from "react";

function IssueCard({ issue, updateStatus, deleteIssue }) {
  return (
    <div className="issue-card">
      <h3>{issue.title}</h3>
      <p>{issue.description}</p>
      <p>Status: <b>{issue.status}</b></p>

      {issue.status !== "Resolved" && (
        <button onClick={() => updateStatus(issue.id)}>
          Mark as Resolved
        </button>
      )}

      <button
        className="delete-btn"
        onClick={() => deleteIssue(issue.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default React.memo(IssueCard);
