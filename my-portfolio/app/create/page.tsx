"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
  link: string;
  image?: string;
}

interface Hobby {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface SocialLink {
  platform: string;
  url: string;
}

interface PortfolioData {
  // Personal Info
  fullName: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  profileImage: string | null;
  coverImage: string | null;
  
  // Professional
  profession: string;
  company: string;
  about: string;
  
  // Sections
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  hobbies: Hobby[];
  socialLinks: SocialLink[];
  
  // Customization
  template: string;
  theme: string;
  customSections: { title: string; content: string }[];
}

const defaultData: PortfolioData = {
  fullName: "",
  tagline: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  profileImage: null,
  coverImage: null,
  profession: "",
  company: "",
  about: "",
  education: [],
  experience: [],
  skills: [],
  projects: [],
  hobbies: [],
  socialLinks: [],
  template: "modern",
  theme: "blue",
  customSections: [],
};

const templates = [
  { id: "modern", name: "Modern", description: "Clean and professional" },
  { id: "creative", name: "Creative", description: "Bold and artistic" },
  { id: "minimal", name: "Minimal", description: "Simple and elegant" },
  { id: "developer", name: "Developer", description: "Tech-focused layout" },
];

const themes = [
  { id: "blue", name: "Ocean Blue", colors: ["#2563eb", "#7c3aed"] },
  { id: "purple", name: "Royal Purple", colors: ["#7c3aed", "#db2777"] },
  { id: "green", name: "Forest Green", colors: ["#059669", "#10b981"] },
  { id: "orange", name: "Sunset Orange", colors: ["#ea580c", "#f59e0b"] },
  { id: "red", name: "Passionate Red", colors: ["#dc2626", "#f97316"] },
  { id: "dark", name: "Dark Mode", colors: ["#1f2937", "#374151"] },
];

const skillCategories = ["Technical", "Soft Skills", "Languages", "Tools", "Other"];

export default function CreatePortfolio() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");
  const [data, setData] = useState<PortfolioData>(defaultData);
  const [previewMode, setPreviewMode] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  // Education handlers
  const addEducation = () => {
    setData({
      ...data,
      education: [
        ...data.education,
        { id: Date.now().toString(), institution: "", degree: "", field: "", startDate: "", endDate: "", description: "" }
      ]
    });
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setData({
      ...data,
      education: data.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    });
  };

  const deleteEducation = (id: string) => {
    setData({ ...data, education: data.education.filter(edu => edu.id !== id) });
  };

  // Experience handlers
  const addExperience = () => {
    setData({
      ...data,
      experience: [
        ...data.experience,
        { id: Date.now().toString(), company: "", position: "", startDate: "", endDate: "", description: "" }
      ]
    });
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setData({
      ...data,
      experience: data.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    });
  };

  const deleteExperience = (id: string) => {
    setData({ ...data, experience: data.experience.filter(exp => exp.id !== id) });
  };

  // Skill handlers
  const addSkill = () => {
    setData({
      ...data,
      skills: [...data.skills, { id: Date.now().toString(), name: "", level: 50, category: "Technical" }]
    });
  };

  const updateSkill = (id: string, field: keyof Skill, value: string | number) => {
    setData({
      ...data,
      skills: data.skills.map(skill => skill.id === id ? { ...skill, [field]: value } : skill)
    });
  };

  const deleteSkill = (id: string) => {
    setData({ ...data, skills: data.skills.filter(skill => skill.id !== id) });
  };

  // Project handlers
  const addProject = () => {
    setData({
      ...data,
      projects: [
        ...data.projects,
        { id: Date.now().toString(), name: "", description: "", technologies: "", link: "" }
      ]
    });
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    setData({
      ...data,
      projects: data.projects.map(proj => proj.id === id ? { ...proj, [field]: value } : proj)
    });
  };

  const deleteProject = (id: string) => {
    setData({ ...data, projects: data.projects.filter(proj => proj.id !== id) });
  };

  // Hobby handlers
  const addHobby = () => {
    setData({
      ...data,
      hobbies: [...data.hobbies, { id: Date.now().toString(), name: "", description: "", icon: "🎯" }]
    });
  };

  const updateHobby = (id: string, field: keyof Hobby, value: string) => {
    setData({
      ...data,
      hobbies: data.hobbies.map(hobby => hobby.id === id ? { ...hobby, [field]: value } : hobby)
    });
  };

  const deleteHobby = (id: string) => {
    setData({ ...data, hobbies: data.hobbies.filter(hobby => hobby.id !== id) });
  };

  // Social links handlers
  const addSocialLink = () => {
    setData({
      ...data,
      socialLinks: [...data.socialLinks, { platform: "GitHub", url: "" }]
    });
  };

  const updateSocialLink = (index: number, field: keyof SocialLink, value: string) => {
    const updated = [...data.socialLinks];
    updated[index] = { ...updated[index], [field]: value };
    setData({ ...data, socialLinks: updated });
  };

  const deleteSocialLink = (index: number) => {
    setData({ ...data, socialLinks: data.socialLinks.filter((_, i) => i !== index) });
  };

  // Custom sections handlers
  const addCustomSection = () => {
    setData({
      ...data,
      customSections: [...data.customSections, { title: "", content: "" }]
    });
  };

  const updateCustomSection = (index: number, field: "title" | "content", value: string) => {
    const updated = [...data.customSections];
    updated[index] = { ...updated[index], [field]: value };
    setData({ ...data, customSections: updated });
  };

  const deleteCustomSection = (index: number) => {
    setData({ ...data, customSections: data.customSections.filter((_, i) => i !== index) });
  };

  // Image upload handlers
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: "profile" | "cover") => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({
          ...data,
          [type === "profile" ? "profileImage" : "coverImage"]: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (type: "profile" | "cover") => {
    setData({ ...data, [type === "profile" ? "profileImage" : "coverImage"]: null });
  };

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        router.push(`/deployed?url=${encodeURIComponent(result.url)}&github=${encodeURIComponent(result.github)}`);
      } else {
        alert(`Deployment failed: ${result.error}`);
      }
    } catch (error) {
      alert("Failed to connect to deployment server. Make sure Python backend is running.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: "personal", label: "👤 Personal", icon: "Personal Info" },
    { id: "professional", label: "💼 Professional", icon: "Career" },
    { id: "education", label: "🎓 Education", icon: "Learning" },
    { id: "experience", label: "💻 Experience", icon: "Work" },
    { id: "skills", label: "⚡ Skills", icon: "Abilities" },
    { id: "projects", label: "🚀 Projects", icon: "Portfolio" },
    { id: "hobbies", label: "🎨 Hobbies", icon: "Interests" },
    { id: "social", label: "🔗 Social", icon: "Links" },
    { id: "custom", label: "📝 Custom", icon: "Extra" },
    { id: "design", label: "🎨 Design", icon: "Style" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-black/30 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Portfolio Builder</h1>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setPreviewMode(!previewMode)}
              className="px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
            >
              {previewMode ? "Edit" : "Preview"}
            </button>
            <button
              type="button"
              onClick={() => setData(defaultData)}
              className="px-4 py-2 bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition"
            >
              Reset All
            </button>
          </div>
        </div>
      </div>

      {previewMode ? (
        <div className="p-8">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="h-64 bg-gradient-to-r from-blue-500 to-purple-600 relative">
              {data.coverImage && (
                <Image src={data.coverImage} alt="Cover" fill className="object-cover" />
              )}
            </div>
            <div className="p-8 -mt-20 relative">
              <div className="w-40 h-40 rounded-full border-4 border-white overflow-hidden bg-white">
                {data.profileImage ? (
                  <Image src={data.profileImage} alt={data.fullName} width={160} height={160} className="object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white">
                    {data.fullName.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mt-4">{data.fullName || "Your Name"}</h1>
              <p className="text-xl text-gray-600">{data.profession || "Your Profession"}</p>
              <p className="text-gray-500 mt-2">{data.tagline || "Your tagline"}</p>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-7xl mx-auto px-6 py-8">
          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-thin">
            {tabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                    : "bg-white/10 text-gray-300 hover:bg-white/20"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            
            {/* Personal Info Tab */}
            {activeTab === "personal" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">Personal Information</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={data.fullName}
                      onChange={handlePersonalChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Tagline</label>
                    <input
                      type="text"
                      name="tagline"
                      value={data.tagline}
                      onChange={handlePersonalChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Full Stack Developer | Problem Solver"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={data.email}
                      onChange={handlePersonalChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={data.phone}
                      onChange={handlePersonalChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="+1 234 567 8900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={data.location}
                      onChange={handlePersonalChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="San Francisco, CA"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Website</label>
                    <input
                      type="url"
                      name="website"
                      value={data.website}
                      onChange={handlePersonalChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">About Me *</label>
                  <textarea
                    name="about"
                    value={data.about}
                    onChange={handlePersonalChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                {/* Image Upload */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Profile Image</label>
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-full bg-white/10 overflow-hidden flex items-center justify-center">
                        {data.profileImage ? (
                          <Image src={data.profileImage} alt="Profile" width={80} height={80} className="object-cover" />
                        ) : (
                          <span className="text-2xl text-gray-400">👤</span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                          Upload
                        </button>
                        {data.profileImage && (
                          <button
                            type="button"
                            onClick={() => removeImage("profile")}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, "profile")}
                      className="hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Cover Image</label>
                    <div className="flex items-center gap-4">
                      <div className="w-32 h-16 rounded-lg bg-white/10 overflow-hidden flex items-center justify-center">
                        {data.coverImage ? (
                          <Image src={data.coverImage} alt="Cover" width={128} height={64} className="object-cover w-full h-full" />
                        ) : (
                          <span className="text-xl text-gray-400">🖼️</span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => coverInputRef.current?.click()}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                          Upload
                        </button>
                        {data.coverImage && (
                          <button
                            type="button"
                            onClick={() => removeImage("cover")}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                    <input
                      ref={coverInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, "cover")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Professional Tab */}
            {activeTab === "professional" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">Professional Information</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Profession *</label>
                    <input
                      type="text"
                      name="profession"
                      value={data.profession}
                      onChange={handlePersonalChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Software Engineer"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={data.company}
                      onChange={handlePersonalChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Google"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Education Tab */}
            {activeTab === "education" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Education</h2>
                  <button
                    type="button"
                    onClick={addEducation}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    + Add Education
                  </button>
                </div>

                {data.education.map((edu, index) => (
                  <div key={edu.id} className="bg-white/5 rounded-xl p-6 border border-white/10 relative">
                    <button
                      type="button"
                      onClick={() => deleteEducation(edu.id)}
                      className="absolute top-4 right-4 px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition text-sm"
                    >
                      Delete
                    </button>
                    <h3 className="text-lg font-semibold text-white mb-4">Education #{index + 1}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Institution Name"
                        value={edu.institution}
                        onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                        className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Degree"
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                        className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Field of Study"
                        value={edu.field}
                        onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                        className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="date"
                          value={edu.startDate}
                          onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                          type="date"
                          value={edu.endDate}
                          onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <textarea
                        placeholder="Description"
                        value={edu.description}
                        onChange={(e) => updateEducation(edu.id, "description", e.target.value)}
                        rows={2}
                        className="md:col-span-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                ))}

                {data.education.length === 0 && (
                  <p className="text-gray-400 text-center py-8">No education added yet. Click "Add Education" to get started.</p>
                )}
              </div>
            )}

            {/* Experience Tab */}
            {activeTab === "experience" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Work Experience</h2>
                  <button
                    type="button"
                    onClick={addExperience}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    + Add Experience
                  </button>
                </div>

                {data.experience.map((exp, index) => (
                  <div key={exp.id} className="bg-white/5 rounded-xl p-6 border border-white/10 relative">
                    <button
                      type="button"
                      onClick={() => deleteExperience(exp.id)}
                      className="absolute top-4 right-4 px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition text-sm"
                    >
                      Delete
                    </button>
                    <h3 className="text-lg font-semibold text-white mb-4">Experience #{index + 1}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Company Name"
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                        className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Position"
                        value={exp.position}
                        onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                        className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="date"
                          value={exp.startDate}
                          onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                          type="date"
                          value={exp.endDate}
                          onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <textarea
                        placeholder="Description"
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                        rows={2}
                        className="md:col-span-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                ))}

                {data.experience.length === 0 && (
                  <p className="text-gray-400 text-center py-8">No experience added yet. Click "Add Experience" to get started.</p>
                )}
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === "skills" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Skills</h2>
                  <button
                    type="button"
                    onClick={addSkill}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    + Add Skill
                  </button>
                </div>

                {data.skills.map((skill, index) => (
                  <div key={skill.id} className="bg-white/5 rounded-xl p-6 border border-white/10 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => deleteSkill(skill.id)}
                      className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition text-sm"
                    >
                      Delete
                    </button>
                    <input
                      type="text"
                      placeholder="Skill Name"
                      value={skill.name}
                      onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                      className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={skill.category}
                      onChange={(e) => updateSkill(skill.id, "category", e.target.value)}
                      className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {skillCategories.map(cat => (
                        <option key={cat} value={cat} className="bg-slate-800">{cat}</option>
                      ))}
                    </select>
                    <div className="flex items-center gap-2 w-32">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={skill.level}
                        onChange={(e) => updateSkill(skill.id, "level", parseInt(e.target.value))}
                        className="flex-1"
                      />
                      <span className="text-white text-sm w-8">{skill.level}%</span>
                    </div>
                  </div>
                ))}

                {data.skills.length === 0 && (
                  <p className="text-gray-400 text-center py-8">No skills added yet. Click "Add Skill" to get started.</p>
                )}
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === "projects" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Projects</h2>
                  <button
                    type="button"
                    onClick={addProject}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    + Add Project
                  </button>
                </div>

                {data.projects.map((project, index) => (
                  <div key={project.id} className="bg-white/5 rounded-xl p-6 border border-white/10 relative">
                    <button
                      type="button"
                      onClick={() => deleteProject(project.id)}
                      className="absolute top-4 right-4 px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition text-sm"
                    >
                      Delete
                    </button>
                    <h3 className="text-lg font-semibold text-white mb-4">Project #{index + 1}</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Project Name"
                        value={project.name}
                        onChange={(e) => updateProject(project.id, "name", e.target.value)}
                        className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="url"
                        placeholder="Project Link"
                        value={project.link}
                        onChange={(e) => updateProject(project.id, "link", e.target.value)}
                        className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Technologies (e.g., React, Node.js, Python)"
                        value={project.technologies}
                        onChange={(e) => updateProject(project.id, "technologies", e.target.value)}
                        className="md:col-span-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <textarea
                        placeholder="Project Description"
                        value={project.description}
                        onChange={(e) => updateProject(project.id, "description", e.target.value)}
                        rows={3}
                        className="md:col-span-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                ))}

                {data.projects.length === 0 && (
                  <p className="text-gray-400 text-center py-8">No projects added yet. Click "Add Project" to get started.</p>
                )}
              </div>
            )}

            {/* Hobbies Tab */}
            {activeTab === "hobbies" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Hobbies & Interests</h2>
                  <button
                    type="button"
                    onClick={addHobby}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    + Add Hobby
                  </button>
                </div>

                {data.hobbies.map((hobby, index) => (
                  <div key={hobby.id} className="bg-white/5 rounded-xl p-6 border border-white/10 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => deleteHobby(hobby.id)}
                      className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition text-sm"
                    >
                      Delete
                    </button>
                    <input
                      type="text"
                      placeholder="Hobby Name"
                      value={hobby.name}
                      onChange={(e) => updateHobby(hobby.id, "name", e.target.value)}
                      className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="Description"
                      value={hobby.description}
                      onChange={(e) => updateHobby(hobby.id, "description", e.target.value)}
                      className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={hobby.icon}
                      onChange={(e) => updateHobby(hobby.id, "icon", e.target.value)}
                      className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="🎯" className="bg-slate-800">🎯</option>
                      <option value="🎨" className="bg-slate-800">🎨</option>
                      <option value="📚" className="bg-slate-800">📚</option>
                      <option value="🎵" className="bg-slate-800">🎵</option>
                      <option value="⚽" className="bg-slate-800">⚽</option>
                      <option value="🎮" className="bg-slate-800">🎮</option>
                      <option value="📷" className="bg-slate-800">📷</option>
                      <option value="✈️" className="bg-slate-800">✈️</option>
                      <option value="🍳" className="bg-slate-800">🍳</option>
                      <option value="🌱" className="bg-slate-800">🌱</option>
                    </select>
                  </div>
                ))}

                {data.hobbies.length === 0 && (
                  <p className="text-gray-400 text-center py-8">No hobbies added yet. Click "Add Hobby" to get started.</p>
                )}
              </div>
            )}

            {/* Social Tab */}
            {activeTab === "social" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Social Links</h2>
                  <button
                    type="button"
                    onClick={addSocialLink}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    + Add Link
                  </button>
                </div>

                {data.socialLinks.map((link, index) => (
                  <div key={index} className="bg-white/5 rounded-xl p-6 border border-white/10 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => deleteSocialLink(index)}
                      className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition text-sm"
                    >
                      Delete
                    </button>
                    <select
                      value={link.platform}
                      onChange={(e) => updateSocialLink(index, "platform", e.target.value)}
                      className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="GitHub" className="bg-slate-800">GitHub</option>
                      <option value="LinkedIn" className="bg-slate-800">LinkedIn</option>
                      <option value="Twitter" className="bg-slate-800">Twitter</option>
                      <option value="Instagram" className="bg-slate-800">Instagram</option>
                      <option value="Facebook" className="bg-slate-800">Facebook</option>
                      <option value="YouTube" className="bg-slate-800">YouTube</option>
                      <option value="Dribbble" className="bg-slate-800">Dribbble</option>
                      <option value="Behance" className="bg-slate-800">Behance</option>
                      <option value="Medium" className="bg-slate-800">Medium</option>
                      <option value="Other" className="bg-slate-800">Other</option>
                    </select>
                    <input
                      type="url"
                      placeholder="Profile URL"
                      value={link.url}
                      onChange={(e) => updateSocialLink(index, "url", e.target.value)}
                      className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                ))}

                {data.socialLinks.length === 0 && (
                  <p className="text-gray-400 text-center py-8">No social links added yet.</p>
                )}
              </div>
            )}

            {/* Custom Sections Tab */}
            {activeTab === "custom" && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">Custom Sections</h2>
                  <button
                    type="button"
                    onClick={addCustomSection}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    + Add Section
                  </button>
                </div>

                {data.customSections.map((section, index) => (
                  <div key={index} className="bg-white/5 rounded-xl p-6 border border-white/10 relative">
                    <button
                      type="button"
                      onClick={() => deleteCustomSection(index)}
                      className="absolute top-4 right-4 px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition text-sm"
                    >
                      Delete
                    </button>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Section Title (e.g., Certifications, Languages, Awards)"
                        value={section.title}
                        onChange={(e) => updateCustomSection(index, "title", e.target.value)}
                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <textarea
                        placeholder="Section Content"
                        value={section.content}
                        onChange={(e) => updateCustomSection(index, "content", e.target.value)}
                        rows={4}
                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                ))}

                {data.customSections.length === 0 && (
                  <p className="text-gray-400 text-center py-8">No custom sections added. Add certifications, languages, awards, or anything else!</p>
                )}
              </div>
            )}

            {/* Design Tab */}
            {activeTab === "design" && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Choose Template</h2>
                  <div className="grid md:grid-cols-4 gap-4">
                    {templates.map(template => (
                      <button
                        key={template.id}
                        type="button"
                        onClick={() => setData({ ...data, template: template.id })}
                        className={`p-6 rounded-xl border-2 transition ${
                          data.template === template.id
                            ? "border-blue-500 bg-blue-500/20"
                            : "border-white/20 bg-white/5 hover:border-white/40"
                        }`}
                      >
                        <div className="text-3xl mb-2">
                          {template.id === "modern" && "🏢"}
                          {template.id === "creative" && "🎨"}
                          {template.id === "minimal" && "✨"}
                          {template.id === "developer" && "💻"}
                        </div>
                        <h3 className="text-white font-semibold">{template.name}</h3>
                        <p className="text-gray-400 text-sm mt-1">{template.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Choose Theme</h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    {themes.map(theme => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setData({ ...data, theme: theme.id })}
                        className={`p-4 rounded-xl border-2 transition flex items-center gap-4 ${
                          data.theme === theme.id
                            ? "border-white bg-white/10"
                            : "border-white/20 bg-white/5 hover:border-white/40"
                        }`}
                      >
                        <div
                          className="w-12 h-12 rounded-full"
                          style={{ background: `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})` }}
                        />
                        <span className="text-white font-medium">{theme.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold rounded-xl transition transform hover:scale-[1.02] shadow-lg"
              >
                {loading ? "🚀 Deploying to Vercel..." : "✨ Deploy Portfolio to Vercel"}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
