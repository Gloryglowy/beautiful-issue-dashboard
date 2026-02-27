
import { useState, useEffect, useMemo } from "react";
import IssueCard from "../components/IssueCard";
import IssueForm from "../components/IssueForm";

function Dashboard({ filter }) {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIssues([
        { id: 1, title: "Login Bug", description: "Fix authentication", status: "Open" },
        { id: 2, title: "Crash Error", description: "App crash on load", status: "Resolved" }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const addIssue = (issue) => {
    setIssues(prev => [
      ...prev,
      { ...issue, id: Date.now(), status: "Open" }
    ]);
  };

  const updateStatus = (id) => {
    setIssues(prev =>
      prev.map(issue =>
        issue.id === id ? { ...issue, status: "Resolved" } : issue
      )
    );
  };

  const deleteIssue = (id) => {
  setIssues(prev =>
    prev.filter(issue => issue.id !== id)
  );
};

  const filteredIssues = useMemo(() => {
    if (filter === "open") return issues.filter(i => i.status === "Open");
    if (filter === "resolved") return issues.filter(i => i.status === "Resolved");
    return issues;
  }, [issues, filter]);

  return (
    <div className="container">
      <h2>Issue Dashboard</h2>
      <IssueForm addIssue={addIssue} />
      {loading ? (
        <p>Loading...</p>
      ) : (
        filteredIssues.map(issue => (
  <IssueCard
    key={issue.id}
    issue={issue}
    updateStatus={updateStatus}
    deleteIssue={deleteIssue}
  />
))
      )}
    </div>
  );
}

export default Dashboard;
