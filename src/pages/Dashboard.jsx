import { useState, useEffect } from "react";
import WelcomeBanner from "../components/WelcomeBanner";
import StatCard from "../components/StatCard";
import MatchOverview from "../components/MatchOverview";
import RecentJobs from "../components/RecentJobs";
import QuickActions from "../components/QuickActions";
import ResumeCard from "../components/ResumeCard";
import RoadmapCard from "../components/RoadmapCard";
import { getUser } from "../utils/storage";
import { fetchSavedJobs } from "../utils/jobsApi";
import { fetchTasks } from "../utils/tasksApi";
import { fetchResume } from "../utils/resumeApi";
import { getResumeProgress, getMissingSections } from "../utils/resumeProgress";
import "../styles/Dashboard.css";

function Dashboard() {
  const user = getUser();
  const firstName = user ? user.name.split(" ")[0] : "Student";

  const [jobs, setJobs] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [resume, setResume] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Page khulte hi teeno cheezein backend se lao (ek saath)
  useEffect(() => {
    async function loadData() {
      try {
        const [jobsData, tasksData, resumeData] = await Promise.all([
          fetchSavedJobs(),
          fetchTasks(),
          fetchResume(),
        ]);

        // Naya job sabse upar dikhane ke liye ulta kar do
        setJobs([...jobsData].reverse());
        setTasks(tasksData);

        // Backend khaali resume ke liye {} deta hai. Purana code null expect karta tha
        setResume(Object.keys(resumeData).length === 0 ? null : resumeData);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status" aria-label="Loading"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger" role="alert">
          Could not load your dashboard: {error}
        </div>
      </div>
    );
  }

  // 1. Kitni jobs analyze hui
  const jobsAnalyzed = jobs.length;

  // 2. Average match percentage
  let totalMatch = 0;
  jobs.forEach((job) => {
    totalMatch = totalMatch + (job.matchPercent || 0);
  });
  const averageMatch = jobs.length === 0 ? 0 : Math.round(totalMatch / jobs.length);

  // 3. Missing skills (duplicate hata ke)
  const allMissing = [];
  jobs.forEach((job) => {
    (job.missingSkills || []).forEach((skill) => {
      if (!allMissing.includes(skill)) {
        allMissing.push(skill);
      }
    });
  });
  const missingCount = allMissing.length;

  // 4. Learning progress
  const doneTasks = tasks.filter((task) => task.completed).length;
  const progress = tasks.length === 0 ? 0 : Math.round((doneTasks / tasks.length) * 100);

  // 5. Resume progress
  const resumeProgress = getResumeProgress(resume);
  const missingSections = getMissingSections(resume);

  return (
    <>
      <WelcomeBanner name={firstName} />
      <div className="stats-row">
        <StatCard
          title="Jobs Analyzed"
          value={jobsAnalyzed}
          icon="bi-briefcase"
          tone="indigo"
          subtitle="Saved job reports"
        />
        <StatCard
          title="Average Match"
          value={averageMatch + "%"}
          icon="bi-bullseye"
          tone="green"
          subtitle="Across all saved jobs"
        />
        <StatCard
          title="Missing Skills"
          value={missingCount}
          icon="bi-exclamation-triangle"
          tone="orange"
          subtitle="Skills to learn"
        />
        <StatCard
          title="Learning Progress"
          value={progress + "%"}
          icon="bi-graph-up-arrow"
          tone="blue"
          subtitle={doneTasks + " of " + tasks.length + " tasks done"}
        />
      </div>

      <div className="overview-row">
        <MatchOverview job={jobs[0]} />
      </div>
      <RecentJobs jobs={jobs} />
      <QuickActions />
      <div className="bottom-row">
        <RoadmapCard tasks={tasks} />
        <ResumeCard progress={resumeProgress} missing={missingSections} />
      </div>
    </>
  );
}

export default Dashboard;