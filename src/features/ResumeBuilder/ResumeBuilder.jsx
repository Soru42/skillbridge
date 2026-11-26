import { useState, useEffect } from "react";
import {
  emptyResume,
  createEducation,
  createProject,
  createExperience,
} from "./utils/emptyResume.js";
import { fetchResume, saveResumeToServer } from "../../utils/resumeApi.js";
import PersonalForm from "./components/PersonalForm.jsx";
import SummaryForm from "./components/SummaryForm.jsx";
import SkillsForm from "./components/SkillsForm.jsx";
import EducationForm from "./components/EducationForm.jsx";
import ProjectsForm from "./components/ProjectsForm.jsx";
import ExperienceForm from "./components/ExperienceForm.jsx";
import CertificationsForm from "./components/CertificationsForm.jsx";
import ResumePreview from "./components/ResumePreview.jsx";
import "./ResumeBuilder.css";
import KeywordSuggestions from "./components/KeywordSuggestions.jsx";


const itemCreators = {
  education: createEducation,
  projects: createProject,
  experience: createExperience,
};

function ResumeBuilder() {
  const [resume, setResume] = useState(emptyResume);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false); // true sirf tab jab server se data aa gaya
  const [loadError, setLoadError] = useState("");
  const [saveStatus, setSaveStatus] = useState("saved"); // "saving" | "saved" | "error"

  // Page khulte hi server se resume lao (sirf ek baar)
  useEffect(() => {
    async function loadResume() {
      try {
        const saved = await fetchResume(); // khaali ho to {}
        setResume({
          ...emptyResume,
          ...saved,
          personal: { ...emptyResume.personal, ...saved.personal },
          skills: { ...emptyResume.skills, ...saved.skills },
        });
        setIsLoaded(true);
      } catch (err) {
        setLoadError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    loadResume();
  }, []);

  // Auto-save: typing rukne ke 800ms baad server par save
  useEffect(() => {
    if (!isLoaded) return; // load fail hua ho to kabhi save mat karo

    setSaveStatus("saving");

    const timer = setTimeout(async () => {
      try {
        await saveResumeToServer(resume);
        setSaveStatus("saved");
      } catch (err) {
        setSaveStatus("error");
      }
    }, 800);

    // Agar user ne phir se type kiya to purana timer cancel
    return () => clearTimeout(timer);
  }, [resume, isLoaded]);

  // ---------- Single cheezein ----------
  function updatePersonal(field, value) {
    setResume({ ...resume, personal: { ...resume.personal, [field]: value } });
  }

  function updateSkills(field, value) {
    setResume({ ...resume, skills: { ...resume.skills, [field]: value } });
  }

  function updateField(field, value) {
    setResume({ ...resume, [field]: value });
  }

  // ---------- List wali cheezein (education, projects, experience) ----------
  function addItem(section) {
    const newItem = itemCreators[section]();
    setResume({ ...resume, [section]: [...resume[section], newItem] });
  }

  function updateItem(section, id, field, value) {
    const updatedList = resume[section].map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    );
    setResume({ ...resume, [section]: updatedList });
  }

  function removeItem(section, id) {
    const filteredList = resume[section].filter((item) => item.id !== id);
    setResume({ ...resume, [section]: filteredList });
  }

  // ---------- Loading / error screens ----------
  if (isLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status" aria-label="Loading"></div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger" role="alert">
          Could not load your resume: {loadError}
        </div>
      </div>
    );
  }

  return (
    <div className="rb-page">
      <div className="rb-header">
        <div className="rb-header-left">
          <div className="rb-header-icon">
            <i className="bi bi-file-earmark-text"></i>
          </div>
          <div>
            <h1 className="rb-title">Resume Builder</h1>
            <p className="rb-subtitle">
              Fill in your details and watch your resume take shape live.
            </p>
          </div>
        </div>

        <div className="rb-header-right">
          <span className="rb-saved-badge">
            {saveStatus === "saving" && (
              <>
                <i className="bi bi-arrow-repeat"></i> Saving...
              </>
            )}
            {saveStatus === "saved" && (
              <>
                <i className="bi bi-check-circle-fill"></i> Auto-saved
              </>
            )}
            {saveStatus === "error" && (
              <>
                <i className="bi bi-exclamation-circle-fill"></i> Not saved
              </>
            )}
          </span>
          <button
            type="button"
            className="rb-download-btn"
            onClick={() => window.print()}
          >
            <i className="bi bi-printer"></i> Download / Print PDF
          </button>
        </div>
      </div>

      <div className="rb-layout">
        <div className="rb-form-side">
          <PersonalForm personal={resume.personal} onChange={updatePersonal} />

          <SummaryForm
            summary={resume.summary}
            onChange={(value) => updateField("summary", value)}
          />

          <SkillsForm skills={resume.skills} onChange={updateSkills} />
          <KeywordSuggestions resume={resume} />

          <EducationForm
            items={resume.education}
            onAdd={() => addItem("education")}
            onUpdate={(id, field, value) => updateItem("education", id, field, value)}
            onRemove={(id) => removeItem("education", id)}
          />

          <ProjectsForm
            items={resume.projects}
            onAdd={() => addItem("projects")}
            onUpdate={(id, field, value) => updateItem("projects", id, field, value)}
            onRemove={(id) => removeItem("projects", id)}
          />

          <ExperienceForm
            items={resume.experience}
            onAdd={() => addItem("experience")}
            onUpdate={(id, field, value) => updateItem("experience", id, field, value)}
            onRemove={(id) => removeItem("experience", id)}
          />

          <CertificationsForm
            certifications={resume.certifications}
            onChange={(value) => updateField("certifications", value)}
          />
        </div>

        <div className="rb-preview-side">
          <ResumePreview resume={resume} />
        </div>
      </div>
    </div>
  );
}

export default ResumeBuilder;