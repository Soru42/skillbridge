import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MatchResults from "../components/MatchResults.jsx";
import { fetchSavedJobs, removeSavedJob } from "../utils/jobsApi.js";
import "../styles/SavedJobs.css";

// "2026-11-17" to "17 Nov 2026" 
function formatDate(dateString) {
    const date = new Date(dateString);
    if (isNaN(date)) return dateString || "Unknown date";
    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function getLevelClass(percent) {
    if (percent >= 70) return "sj-badge-high";
    if (percent >= 40) return "sj-badge-mid";
    return "sj-badge-low";
}

function SavedJobs() {
    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [openJobId, setOpenJobId] = useState(null);

    useEffect(() => {
        async function loadJobs() {
            try {
                const data = await fetchSavedJobs();
                setJobs([...data].reverse());
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        }
        loadJobs();
    }, []);

    function handleReopen(id) {
        // Agar wahi job pehle se khuli hai to band kar do, warna kholo
        setOpenJobId(openJobId === id ? null : id);
    }

    async function handleDelete(id) {
        const sure = window.confirm("Delete this saved job?");
        if (!sure) return;

        try {
            await removeSavedJob(id); // backend se hatao
            setJobs(jobs.filter((job) => job.id !== id)); // screen se hatao
            if (openJobId === id) {
                setOpenJobId(null); // agar wahi job khuli thi to band kar do
            }
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="container py-4">
            {/* Page header */}
            <div className="sj-header">
                <div>
                    <h2 className="sj-title">Saved Jobs</h2>
                    <p className="sj-sub">
                        {isLoading
                            ? "Loading your saved jobs..."
                            : jobs.length === 0
                            ? "Jobs you save from the Job Matcher will appear here"
                            : `${jobs.length} saved ${jobs.length === 1 ? "job" : "jobs"}, reopen any report or remove it`}
                    </p>
                </div>
                <Link to="/job-matcher" className="sj-new-btn">
                    <i className="bi bi-plus-lg"></i> Analyze new job
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger py-2" role="alert">
                    {error}
                </div>
            )}

            {isLoading ? (
                <div className="text-center py-5">
                    <div className="spinner-border" role="status" aria-label="Loading"></div>
                </div>
            ) : jobs.length === 0 ? (
                <div className="sj-empty">
                    <div className="sj-empty-icon">
                        <i className="bi bi-briefcase"></i>
                    </div>
                    <h5>No saved jobs yet</h5>
                    <p>Analyze a job in the Job Matcher and save it to track your progress.</p>
                    <Link to="/job-matcher" className="sj-new-btn">
                        Open Job Matcher
                    </Link>
                </div>
            ) : (
                <div className="sj-list">
                    {jobs.map((job) => {
                        const title = job.jobTitle || "Untitled job";
                        const matchedCount = (job.matchedSkills || []).length;
                        const missingCount = (job.missingSkills || []).length;
                        const isOpen = openJobId === job.id;

                        return (
                            <div key={job.id}>
                                <div className="sj-card">
                                    <div className="sj-avatar">
                                        {title.charAt(0).toUpperCase()}
                                    </div>

                                    <div className="sj-info">
                                        <h5 className="sj-job-title">{title}</h5>
                                        <p className="sj-company">
                                            {job.company || "Company not provided"}
                                        </p>
                                        <p className="sj-meta">
                                            <span>
                                                <i className="bi bi-calendar3"></i>{" "}
                                                {formatDate(job.dateAnalyzed)}
                                            </span>
                                            <span>
                                                <i className="bi bi-check-circle"></i> {matchedCount} matched
                                            </span>
                                            <span>
                                                <i className="bi bi-exclamation-circle"></i> {missingCount} to develop
                                            </span>
                                        </p>
                                    </div>

                                    <div className="sj-side">
                                        <span className={`sj-badge ${getLevelClass(job.matchPercent)}`}>
                                            {job.matchPercent}% match
                                        </span>
                                        <div className="sj-actions">
                                            <button
                                                type="button"
                                                className="sj-btn-open"
                                                onClick={() => handleReopen(job.id)}
                                            >
                                                {isOpen ? "Hide details" : "Reopen"}
                                            </button>
                                            <button
                                                type="button"
                                                className="sj-btn-delete"
                                                onClick={() => handleDelete(job.id)}
                                            >
                                                <i className="bi bi-trash3"></i> Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {isOpen && (
                                    <MatchResults
                                        result={{
                                            matchPercent: job.matchPercent,
                                            matchedSkills: job.matchedSkills || [],
                                            missingSkills: job.missingSkills || [],
                                            softMatched: job.softMatched || [],
                                            softMissing: job.softMissing || [],
                                        }}
                                        jobTitle={job.jobTitle || ""}
                                        company={job.company || ""}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default SavedJobs;