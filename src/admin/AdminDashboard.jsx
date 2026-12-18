import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

// Original projects already displayed on the public website
const originalProjects = [
    { title: "Modular Kitchen", category: "Kitchen Design", image: "modular-kitchen.webp" },
    { title: "False Ceiling", category: "Ceiling Design", image: "false-ceiling.webp" },
    { title: "Luxury Bathroom", category: "Bathroom Design", image: "luxury-bathroom.webp" },
    { title: "Custom Wardrobe", category: "Storage Design", image: "wardrobe.webp" },
    { title: "Home Interior", category: "Residential Interior", image: "home-interior.webp" },
    { title: "Living Room", category: "Living Space", image: "living-room.webp" },
    { title: "Designer TV Unit", category: "TV Unit Design", image: "tv-unit.webp" },
    { title: "Pooja Room", category: "Pooja Room Design", image: "pooja-room.webp" },
    { title: "Bedroom Interior", category: "Bedroom Design", image: "bedroom.webp" },
    { title: "Wall Decor", category: "Wall Design", image: "wall-decor.webp" },
    { title: "Staircase Interior", category: "Staircase Design", image: "staircase.webp" },
    { title: "Balcony Interior", category: "Balcony Design", image: "balcony.webp" },
];

const normalizeTitle = (title) =>
    String(title || "").trim().toLowerCase().replace(/\s+/g, " ");

function AdminDashboard() {
    const navigate = useNavigate();

    // Enquiries
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState("");
    const [enquirySearch, setEnquirySearch] = useState("");

    // Services
    const [services, setServices] = useState([]);
    const [servicesLoading, setServicesLoading] = useState(true);
    const [servicesError, setServicesError] = useState("");

    const [serviceTitle, setServiceTitle] = useState("");
    const [serviceDescription, setServiceDescription] = useState("");
    const [serviceIcon, setServiceIcon] = useState("home");
    const [serviceOrder, setServiceOrder] = useState(0);
    const [serviceMessage, setServiceMessage] = useState("");
    const [addingService, setAddingService] = useState(false);
    const [editingServiceId, setEditingServiceId] = useState("");
    const [editServiceTitle, setEditServiceTitle] = useState("");
    const [editServiceDescription, setEditServiceDescription] = useState("");
    const [editServiceIcon, setEditServiceIcon] = useState("home");
    const [editServiceOrder, setEditServiceOrder] = useState(0);
    const [updatingService, setUpdatingService] = useState(false);

    // Projects
    const [projects, setProjects] = useState([]);
    const [projectsLoading, setProjectsLoading] = useState(true);
    const [projectsError, setProjectsError] = useState("");

    const [projectTitle, setProjectTitle] = useState("");
    const [projectCategory, setProjectCategory] = useState("");
    const [projectDescription, setProjectDescription] = useState("");
    const [projectOrder, setProjectOrder] = useState(0);

    const [projectFiles, setProjectFiles] = useState([]);
    const [projectPreviews, setProjectPreviews] = useState([]);
    const [projectMessage, setProjectMessage] = useState("");
    const [addingProject, setAddingProject] = useState(false);

    // Add images to original or database projects
    const [selectedExistingProject, setSelectedExistingProject] = useState("");
    const [existingProjectFiles, setExistingProjectFiles] = useState([]);
    const [existingProjectPreviews, setExistingProjectPreviews] = useState([]);
    const [existingProjectMessage, setExistingProjectMessage] = useState("");
    const [uploadingExistingProject, setUploadingExistingProject] = useState(false);
    // Edit Existing Project States
    const [editingProjectId, setEditingProjectId] = useState(null);
    const [editProjectTitle, setEditProjectTitle] = useState("");
    const [editProjectCategory, setEditProjectCategory] = useState("");
    const [editProjectDescription, setEditProjectDescription] = useState("");
    const [editProjectOrder, setEditProjectOrder] = useState(0);
    const [updatingProject, setUpdatingProject] = useState(false);
    const [editProjectMessage, setEditProjectMessage] = useState("");
    // Existing database project gallery uploads
    const [galleryFiles, setGalleryFiles] = useState({});
    const [galleryPreviews, setGalleryPreviews] = useState({});
    const [uploadingGallery, setUploadingGallery] = useState({});
    const [galleryMessages, setGalleryMessages] = useState({});

    // Fetch dashboard data

const fetchEnquiries = async () => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
        navigate("/admin");
        return;
    }

    try {
        setLoading(true);
        setFetchError("");

        const response = await fetch(
            "https://birendra-interior.onrender.com/api/enquiries",
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (response.status === 401 || response.status === 403) {
            sessionStorage.removeItem("adminToken");
            navigate("/admin");
            return;
        }

        if (!response.ok) {
            throw new Error("Unable to load enquiries.");
        }

        const data = await response.json();
        setEnquiries(data.enquiries || []);
    } catch (error) {
        setFetchError(error.message || "Something went wrong.");
    } finally {
        setLoading(false);
    }
};


const updateEnquiryStatus = async (id, status) => {
    try {
        const token = sessionStorage.getItem("adminToken");

        const response = await fetch(
            `https://birendra-interior.onrender.com/api/enquiries/${id}/status`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ status }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to update status.");
        }

        await fetchEnquiries();
        alert("Enquiry status updated successfully!");
    } catch (error) {
        alert(error.message);
    }
};


const deleteEnquiry = async (id) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) return;

    try {
        const token = sessionStorage.getItem("adminToken");

        const response = await fetch(
            `https://birendra-interior.onrender.com/api/enquiries/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to delete enquiry.");
        }

        await fetchEnquiries();
        alert("Enquiry deleted successfully!");
    } catch (error) {
        alert(error.message);
    }
};


useEffect(() => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
        navigate("/admin");
        return;
    }

    const fetchServices = async () => {
        try {
            const response = await fetch(
                "https://birendra-interior.onrender.com/api/services"
            );

            if (!response.ok) {
                throw new Error("Unable to load services.");
            }

            const data = await response.json();
            setServices(data.services || []);
        } catch (error) {
            setServicesError(error.message);
        } finally {
            setServicesLoading(false);
        }
    };

    const fetchProjects = async () => {
        try {
            const response = await fetch(
                "https://birendra-interior.onrender.com/api/projects"
            );

            if (!response.ok) {
                throw new Error("Unable to load projects.");
            }

            const data = await response.json();
            setProjects(data.projects || []);
        } catch (error) {
            setProjectsError(error.message);
        } finally {
            setProjectsLoading(false);
        }
    };

    fetchEnquiries();
    fetchServices();
    fetchProjects();
}, [navigate]);



    const existingProjectOptions = [
        ...originalProjects.map((original) => {
            const matchingProject = projects.find(
                (project) =>
                    normalizeTitle(project.title) ===
                    normalizeTitle(original.title)
            );

            return matchingProject
                ? {
                    value: matchingProject._id,
                    title: original.title,
                    category: original.category,
                    databaseProject: matchingProject,
                }
                : {
                    value: `legacy:${original.title}`,
                    title: original.title,
                    category: original.category,
                    databaseProject: null,
                };
        }),
        ...projects
            .filter(
                (project) =>
                    !originalProjects.some(
                        (original) =>
                            normalizeTitle(original.title) ===
                            normalizeTitle(project.title)
                    )
            )
            .map((project) => ({
                value: project._id,
                title: project.title,
                category: project.category,
                databaseProject: project,
            })),
    ];

    // Logout
    const handleLogout = () => {
        sessionStorage.removeItem("adminToken");
        navigate("/admin");
    };

    // Add service
    const handleAddService = async (e) => {
        e.preventDefault();

        const token = sessionStorage.getItem("adminToken");

        setAddingService(true);
        setServiceMessage("");

        try {
            const response = await fetch(
                "https://birendra-interior.onrender.com/api/services",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        title: serviceTitle,
                        description: serviceDescription,
                        icon: serviceIcon,
                        order: Number(serviceOrder),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to add service.");
            }

            setServices((prev) => [...prev, data.service]);
            setServiceTitle("");
            setServiceDescription("");
            setServiceIcon("home");
            setServiceOrder(0);
            setServiceMessage("Service added successfully!");
        } catch (error) {
            setServiceMessage(error.message);
        } finally {
            setAddingService(false);
        }
    };
    // Start editing a service
const handleEditService = (service) => {
    setEditingServiceId(service._id);
    setEditServiceTitle(service.title);
    setEditServiceDescription(service.description);
    setEditServiceIcon(service.icon || "home");
    setEditServiceOrder(service.order || 0);
    setServiceMessage("");
};

// Cancel editing
const handleCancelEditService = () => {
    setEditingServiceId("");
    setEditServiceTitle("");
    setEditServiceDescription("");
    setEditServiceIcon("home");
    setEditServiceOrder(0);
};

// Update service
const handleUpdateService = async (e) => {
    e.preventDefault();

    const token = sessionStorage.getItem("adminToken");

    setUpdatingService(true);
    setServiceMessage("");

    try {
        const response = await fetch(
            `https://birendra-interior.onrender.com/api/services/${editingServiceId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title: editServiceTitle,
                    description: editServiceDescription,
                    icon: editServiceIcon,
                    order: Number(editServiceOrder),
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to update service.");
        }

        setServices((prev) =>
            prev.map((service) =>
                service._id === editingServiceId
                    ? data.service || {
                        ...service,
                        title: editServiceTitle,
                        description: editServiceDescription,
                        icon: editServiceIcon,
                        order: Number(editServiceOrder),
                    }
                    : service
            )
        );

        handleCancelEditService();
        setServiceMessage("Service updated successfully!");
    } catch (error) {
        setServiceMessage(error.message);
    } finally {
        setUpdatingService(false);
    }
};

// Delete service
const handleDeleteService = async (serviceId) => {
    const confirmed = window.confirm(
        "Are you sure you want to delete this service?"
    );

    if (!confirmed) return;

    const token = sessionStorage.getItem("adminToken");

    try {
        const response = await fetch(
            `https://birendra-interior.onrender.com/api/services/${serviceId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to delete service.");
        }

        setServices((prev) =>
            prev.filter((service) => service._id !== serviceId)
        );

        if (editingServiceId === serviceId) {
            handleCancelEditService();
        }

        setServiceMessage("Service deleted successfully!");
    } catch (error) {
        setServiceMessage(error.message);
    }
};

    // Select images for a new project
    const handleProjectFileChange = (e) => {
        const files = Array.from(e.target.files || []);

        projectPreviews.forEach((url) => URL.revokeObjectURL(url));

        setProjectFiles(files);
        setProjectPreviews(
            files.map((file) => URL.createObjectURL(file))
        );
    };

    // Add a completely new project
    const handleAddProject = async (e) => {
        e.preventDefault();

        if (projectFiles.length === 0) {
            setProjectMessage("Please select at least one image.");
            return;
        }

        const token = sessionStorage.getItem("adminToken");

        setAddingProject(true);
        setProjectMessage("");

        try {
            const formData = new FormData();

            formData.append("title", projectTitle);
            formData.append("category", projectCategory);
            formData.append("description", projectDescription);
            formData.append("order", Number(projectOrder));

            projectFiles.forEach((file) => {
                formData.append("images", file);
            });

            const response = await fetch(
                "https://birendra-interior.onrender.com/api/projects",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    body: formData,
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to add project.");
            }

            setProjects((prev) => [...prev, data.project]);

            setProjectTitle("");
            setProjectCategory("");
            setProjectDescription("");
            setProjectOrder(0);
            setProjectFiles([]);

            projectPreviews.forEach((url) => URL.revokeObjectURL(url));
            setProjectPreviews([]);
            e.target.reset();

            setProjectMessage("Project added successfully!");
        } catch (error) {
            setProjectMessage(error.message);
        } finally {
            setAddingProject(false);
        }
    };
        // Select images for an original or existing project
    const handleExistingProjectFileChange = (e) => {
        const files = Array.from(e.target.files || []);

        existingProjectPreviews.forEach((url) =>
            URL.revokeObjectURL(url)
        );

        setExistingProjectFiles(files);
        setExistingProjectPreviews(
            files.map((file) => URL.createObjectURL(file))
        );
        setExistingProjectMessage("");
    };



    const handleUploadToExistingProject = async (e) => {
        e.preventDefault();

        if (!selectedExistingProject) {
            setExistingProjectMessage("Please select a project.");
            return;
        }

        if (existingProjectFiles.length === 0) {
            setExistingProjectMessage("Please select at least one image.");
            return;
        }

        const token = sessionStorage.getItem("adminToken");
        const selectedOption = existingProjectOptions.find(
            (option) => option.value === selectedExistingProject
        );

        if (!selectedOption) {
            setExistingProjectMessage("Selected project could not be found.");
            return;
        }

        setUploadingExistingProject(true);
        setExistingProjectMessage("");

        try {
            const formData = new FormData();

            existingProjectFiles.forEach((file) => {
                formData.append("images", file);
            });

            let url;
            let method;

            if (selectedProjectIsLegacy(selectedExistingProject)) {

                formData.append("title", selectedOption.title);
                formData.append("category", selectedOption.category);
                formData.append("description", "");
                formData.append(
                    "order",
                    String(
                        originalProjects.findIndex(
                            (item) => item.title === selectedOption.title
                        )
                    )
                );

                url = "https://birendra-interior.onrender.com/api/projects";
                method = "POST";
            } else {

                url = `https://birendra-interior.onrender.com/api/projects/${selectedExistingProject}/images`;
                method = "POST";
            }

            const response = await fetch(url, {
                method,
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to upload project images."
                );
            }

            if (selectedProjectIsLegacy(selectedExistingProject)) {
                setProjects((prev) => [...prev, data.project]);


                setSelectedExistingProject(data.project._id);
            } else {
                setProjects((prev) =>
                    prev.map((project) =>
                        project._id === selectedExistingProject
                            ? data.project
                            : project
                    )
                );
            }

            existingProjectPreviews.forEach((url) =>
                URL.revokeObjectURL(url)
            );

            setExistingProjectFiles([]);
            setExistingProjectPreviews([]);
            e.target.reset();

            setExistingProjectMessage(
                "Images uploaded successfully! Previous images have been kept."
            );
        } catch (error) {
            setExistingProjectMessage(error.message);
        } finally {
            setUploadingExistingProject(false);
        }
    };

    // Check if selected option represents an original project not yet in DB
    function selectedProjectIsLegacy(value) {
        return String(value).startsWith("legacy:");
    }

    // Select more images for a database project
    const handleGalleryFileChange = (projectId, files) => {
        const selectedFiles = Array.from(files || []);
        const oldPreviews = galleryPreviews[projectId] || [];

        oldPreviews.forEach((url) => URL.revokeObjectURL(url));

        setGalleryFiles((prev) => ({
            ...prev,
            [projectId]: selectedFiles,
        }));

        setGalleryPreviews((prev) => ({
            ...prev,
            [projectId]: selectedFiles.map((file) =>
                URL.createObjectURL(file)
            ),
        }));

        setGalleryMessages((prev) => ({
            ...prev,
            [projectId]: "",
        }));
    };

    // Upload images to an existing database project
    const handleUploadGallery = async (projectId) => {
        const files = galleryFiles[projectId] || [];

        if (files.length === 0) {
            setGalleryMessages((prev) => ({
                ...prev,
                [projectId]: "Please select images first.",
            }));
            return;
        }

        const token = sessionStorage.getItem("adminToken");

        setUploadingGallery((prev) => ({
            ...prev,
            [projectId]: true,
        }));

        setGalleryMessages((prev) => ({
            ...prev,
            [projectId]: "",
        }));

        try {
            const formData = new FormData();

            files.forEach((file) => {
                formData.append("images", file);
            });

            const response = await fetch(
                `https://birendra-interior.onrender.com/api/projects/${projectId}/images`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    body: formData,
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to upload images.");
            }

            setProjects((prev) =>
                prev.map((project) =>
                    project._id === projectId ? data.project : project
                )
            );

            (galleryPreviews[projectId] || []).forEach((url) =>
                URL.revokeObjectURL(url)
            );

            setGalleryFiles((prev) => ({
                ...prev,
                [projectId]: [],
            }));

            setGalleryPreviews((prev) => ({
                ...prev,
                [projectId]: [],
            }));

            setGalleryMessages((prev) => ({
                ...prev,
                [projectId]: "Images uploaded successfully!",
            }));
        } catch (error) {
            setGalleryMessages((prev) => ({
                ...prev,
                [projectId]: error.message,
            }));
        } finally {
            setUploadingGallery((prev) => ({
                ...prev,
                [projectId]: false,
            }));
        }
    };

    // Delete an individual gallery image
    const handleDeleteGalleryImage = async (projectId, imageId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this image?"
        );

        if (!confirmed) return;

        const token = sessionStorage.getItem("adminToken");

        try {
            const response = await fetch(
                `https://birendra-interior.onrender.com/api/projects/${projectId}/images/${imageId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete image.");
            }

            setProjects((prev) =>
                prev.map((project) =>
                    project._id === projectId ? data.project : project
                )
            );
        } catch (error) {
            alert(error.message);
        }
    };

    // Delete an entire database project
    const handleDeleteProject = async (projectId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this entire project and its images?"
        );

        if (!confirmed) return;

        const token = sessionStorage.getItem("adminToken");

        try {
            const response = await fetch(
                `https://birendra-interior.onrender.com/api/projects/${projectId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to delete project.");
            }

            setProjects((prev) =>
                prev.filter((project) => project._id !== projectId)
            );

            if (selectedExistingProject === projectId) {
                setSelectedExistingProject("");
            }
        } catch (error) {
            alert(error.message);
        }
    };
    // Start Editing an Existing Project
const handleEditProject = (project) => {
    setEditingProjectId(project._id);
    setEditProjectTitle(project.title || "");
    setEditProjectCategory(project.category || "");
    setEditProjectDescription(project.description || "");
    setEditProjectOrder(project.order ?? 0);
    setEditProjectMessage("");
};

// Save Updated Project
const handleUpdateProject = async (projectId) => {
    if (!editProjectTitle.trim() || !editProjectCategory.trim()) {
        setEditProjectMessage("Title and category are required.");
        return;
    }

    const token = sessionStorage.getItem("adminToken");

    setUpdatingProject(true);
    setEditProjectMessage("");

    try {
        const response = await fetch(
            `https://birendra-interior.onrender.com/api/projects/${projectId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title: editProjectTitle.trim(),
                    category: editProjectCategory.trim(),
                    description: editProjectDescription.trim(),
                    order: Number(editProjectOrder),
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to update project.");
        }

        setProjects((prev) =>
            prev.map((project) =>
                project._id === projectId ? data.project : project
            )
        );

        setEditingProjectId(null);
        setEditProjectMessage("Project updated successfully!");
    } catch (error) {
        setEditProjectMessage(error.message);
    } finally {
        setUpdatingProject(false);
    }
};

    // Scroll to dashboard sections
    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    // Enquiry statistics
    const today = new Date();

    const todayEnquiries = enquiries.filter((item) => {
        const enquiryDate = new Date(item.createdAt);
        return enquiryDate.toDateString() === today.toDateString();
    });

    const monthEnquiries = enquiries.filter((item) => {
        const enquiryDate = new Date(item.createdAt);

        return (
            enquiryDate.getMonth() === today.getMonth() &&
            enquiryDate.getFullYear() === today.getFullYear()
        );
    });

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <img
                        src={`${import.meta.env.BASE_URL}images/birendra-logo.webp`}
                        alt="Birendra Interior Logo"
                    />
                </div>

                <nav className="admin-nav">
                    <button
                        className="active"
                        onClick={() => scrollToSection("overview")}
                    >
                        Overview
                    </button>

                    <button onClick={() => scrollToSection("enquiries")}>
                        Customer Enquiries
                    </button>

                    <button onClick={() => scrollToSection("services")}>
                        Manage Services
                    </button>

                    <button onClick={() => scrollToSection("projects")}>
                        Manage Projects
                    </button>
                </nav>
            </aside>

            {/* Main Dashboard */}
            <main className="admin-main">
                <div className="admin-topbar" id="overview">
                    <h1>Dashboard Overview</h1>

                    <button className="admin-logout" onClick={handleLogout}>
                        Logout
                    </button>
                                    </div>

                {/* Statistics */}
                <section className="admin-stats">
                    <div className="admin-stat-card">
                        <h3>Total Enquiries</h3>
                        <h2>{enquiries.length}</h2>
                    </div>

                    <div className="admin-stat-card">
                        <h3>Today's Enquiries</h3>
                        <h2>{todayEnquiries.length}</h2>
                    </div>

                    <div className="admin-stat-card">
                        <h3>This Month</h3>
                        <h2>{monthEnquiries.length}</h2>
                    </div>
                     <div className="admin-stat-card">
                        <h3>New Enquiries</h3>
                        <h2>{enquiries.filter(item => (item.status || "New") === "New").length}</h2>
                     </div>

                     <div className="admin-stat-card">
                         <h3>Contacted Enquiries</h3>
                         <h2>{enquiries.filter(item => item.status === "Contacted").length}</h2>
                     </div>

                     <div className="admin-stat-card">
                         <h3>Completed Enquiries</h3>
                         <h2>{enquiries.filter(item => item.status === "Completed").length}</h2>
                     </div>
                </section>

                {/* Customer Enquiries */}

<section className="admin-section" id="enquiries">
    <h2>Customer Enquiries</h2>
    <input
    type="text"
    placeholder="Search by name, phone or email..."
    value={enquirySearch}
    onChange={(e) => setEnquirySearch(e.target.value)}
    className="enquiry-search"
/>

    {loading ? (
        <p>Loading enquiries...</p>
    ) : fetchError ? (
        <p>{fetchError}</p>
    ) : enquiries.length === 0 ? (
        <p>No enquiries found.</p>
    ) : (
      <div className="admin-table-wrapper">
    <table className="admin-table">
        <thead>
            <tr>
                <th>Customer Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Message</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
        </thead>

        <tbody>
            {enquiries
                .filter((item) =>
                    `${item.name} ${item.phone} ${item.email}`
                        .toLowerCase()
                        .includes(enquirySearch.toLowerCase())
                )
                .map((item) => (
                    <tr key={item._id}>
                        <td>{item.name}</td>
                        <td>{item.phone}</td>
                        <td>{item.email}</td>
                        <td>{item.message}</td>
                        <td>
                            {new Date(item.createdAt).toLocaleString()}
                        </td>
                        <td>
                            <select
                                value={item.status || "New"}
                                onChange={(e) =>
                                    updateEnquiryStatus(
                                        item._id,
                                        e.target.value
                                    )
                                }
                            >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </td>
                        <td>
                            <button
                                type="button"
                                onClick={() => deleteEnquiry(item._id)}
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
        </tbody>
    </table>
</div>
    )}
</section>


                {/* Manage Services */}
                <section className="admin-section" id="services">
                    <h2>Manage Services</h2>

                    <form onSubmit={handleAddService} className="admin-form">
                        <input
                            type="text"
                            placeholder="Service Title"
                            value={serviceTitle}
                            onChange={(e) => setServiceTitle(e.target.value)}
                            required
                        />

                        <textarea
                            placeholder="Service Description"
                            value={serviceDescription}
                            onChange={(e) => setServiceDescription(e.target.value)}
                            required
                        />

                        <select
                            value={serviceIcon}
                            onChange={(e) => setServiceIcon(e.target.value)}
                            required 
                            >                        
                            <option value="home">Home</option>
                            <option value="grid">Grid</option>
                            <option value="layers">Layers</option>
                            <option value="droplet">Droplet</option>
                            <option value="box">Box</option>
                            <option value="monitor">Monitor</option>
                            <option value="tv">TV</option>
                            <option value="sun">Sun</option>
                            <option value="image">Image</option>
                            <option value="wind">Wind</option>
                            <option value="heart">Heart</option>
                            <option value="shield">Shield</option>
                            <option value="eye">Eye</option>
                            <option value="compass">Compass</option>
                            <option value="users">Users</option>
                            <option value="clock">Clock</option>
                       </select>

                        <input
                            type="number"
                            placeholder="Display Order"
                            min="0"
                            value={serviceOrder}
                            onChange={(e) => setServiceOrder(e.target.value)}
                        />

                        <button type="submit" disabled={addingService}>
                            {addingService ? "Adding..." : "Add Service"}
                        </button>

                        {serviceMessage && <p>{serviceMessage}</p>}
                    </form>

                  {servicesLoading ? (
    <p>Loading services...</p>
) : servicesError ? (
    <p>{servicesError}</p>
) : services.length === 0 ? (
    <p>No services found. Add your first service above.</p>
) : (
    <div className="admin-services-list">
        {services.map((service) => (
            <div
                key={service._id}
                className="admin-service-card"
                style={{
                    border: "1px solid #ddd",
                    padding: "20px",
                    borderRadius: "10px",
                    marginTop: "15px",
                }}
            >
                {editingServiceId === service._id ? (
                    <form
                        onSubmit={handleUpdateService}
                        className="admin-form"
                    >
                        <h3>Edit Service</h3>

                        <input
                            type="text"
                            placeholder="Service Title"
                            value={editServiceTitle}
                            onChange={(e) =>
                                setEditServiceTitle(e.target.value)
                            }
                            required
                        />

                        <textarea
                            placeholder="Service Description"
                            value={editServiceDescription}
                            onChange={(e) =>
                                setEditServiceDescription(e.target.value)
                            }
                            required
                        />

                        <select
                            value={editServiceIcon}
                            onChange={(e) =>
                                setEditServiceIcon(e.target.value)
                            }
                        >
                            <option value="home">Home</option>
                            <option value="grid">Grid</option>
                            <option value="layers">Layers</option>
                            <option value="droplet">Droplet</option>
                            <option value="box">Box</option>
                            <option value="monitor">Monitor</option>
                            <option value="tv">TV</option>
                            <option value="sun">Sun</option>
                            <option value="image">Image</option>
                            <option value="wind">Wind</option>
                            <option value="heart">Heart</option>
                            <option value="shield">Shield</option>
                            <option value="eye">Eye</option>
                            <option value="compass">Compass</option>
                            <option value="users">Users</option>
                            <option value="clock">Clock</option>
                        </select>

                        <input
                            type="number"
                            min="0"
                            placeholder="Display Order"
                            value={editServiceOrder}
                            onChange={(e) =>
                                setEditServiceOrder(e.target.value)
                            }
                        />

                        <button
                            type="submit"
                            disabled={updatingService}
                        >
                            {updatingService
                                ? "Updating..."
                                : "Save Changes"}
                        </button>

                        <button
                            type="button"
                            onClick={handleCancelEditService}
                        >
                            Cancel
                        </button>
                    </form>
                ) : (
                    <>
                        <h3>{service.title}</h3>

                        <p>{service.description}</p>

                        <p>
                            <strong>Icon:</strong> {service.icon}
                        </p>

                        <p>
                            <strong>Display Order:</strong> {service.order}
                        </p>

                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "10px",
                                marginTop: "15px",
                            }}
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    handleEditService(service)
                                }
                            >
                                Edit Service
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    handleDeleteService(service._id)
                                }
                            >
                                Delete Service
                            </button>
                        </div>
                    </>
                )}
            </div>
        ))}
    </div>
)}
                </section>

                {/* Manage Projects */}
                <section className="admin-section" id="projects">
                    <h2>Manage Projects</h2>

                    {/* Add New Project */}
                    <form onSubmit={handleAddProject} className="admin-form">
                        <h3>Add New Project</h3>

                        <input
                            type="text"
                            placeholder="Project Title"
                            value={projectTitle}
                            onChange={(e) => setProjectTitle(e.target.value)}
                            required
                        />

                        <input
                            type="text"
                            placeholder="Project Category"
                            value={projectCategory}
                            onChange={(e) => setProjectCategory(e.target.value)}
                            required
                        />

                        <textarea
                            placeholder="Project Description"
                            value={projectDescription}
                            onChange={(e) => setProjectDescription(e.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Display Order"
                            min="0"
                            value={projectOrder}
                            onChange={(e) => setProjectOrder(e.target.value)}
                        />

                        <label>Select Project Images (Multiple)</label>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            onChange={handleProjectFileChange}
                        />

                        {projectPreviews.length > 0 && (
                            <div style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "12px",
                                margin: "15px 0",
                            }}>
                                {projectPreviews.map((preview, index) => (
                                    <img
                                        key={index}
                                        src={preview}
                                        alt={`Project preview ${index + 1}`}
                                        style={{
                                            width: "120px",
                                            height: "90px",
                                            objectFit: "cover",
                                            borderRadius: "8px",
                                        }}
                                    />
                                ))}
                            </div>
                        )}

                        <p>{projectFiles.length} image(s) selected</p>

                        <button type="submit" disabled={addingProject}>
                            {addingProject ? "Uploading Project..." : "Add Project"}
                        </button>

                        {projectMessage && <p>{projectMessage}</p>}
                    </form>

                    {/* NEW: Add Images to Original or Existing Project */}
                    <div className="admin-form" style={{ marginTop: "30px" }}>
                        <h3>Add Images to Existing Project</h3>

                        <p>
                            Select one of your existing projects. New images
                            will be added to its gallery without removing
                            previous images.
                        </p>

                        <form onSubmit={handleUploadToExistingProject}>
                            <label htmlFor="existing-project-select">
                                Choose Existing Project
                            </label>

                            <select
                                id="existing-project-select"
                                value={selectedExistingProject}
                                onChange={(e) => {
                                    setSelectedExistingProject(e.target.value);
                                    setExistingProjectMessage("");
                                }}
                                required
                                style={{
                                    width: "100%",
                                    padding: "12px",
                                    margin: "10px 0 18px",
                                }}
                            >
                                <option value="">Select a project</option>

                                {existingProjectOptions.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.title}
                                        {option.databaseProject
                                            ? " — Existing gallery"
                                            : " — Original website project"}
                                    </option>
                                ))}
                            </select>

                            <label htmlFor="existing-project-images">
                                Select Additional Images
                            </label>

                            <input
                                id="existing-project-images"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                onChange={handleExistingProjectFileChange}
                            />

                            {existingProjectPreviews.length > 0 && (
                                <div style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "12px",
                                    margin: "15px 0",
                                }}>
                                    {existingProjectPreviews.map((preview, index) => (
                                        <img
                                            key={index}
                                            src={preview}
                                            alt={`Additional image preview ${index + 1}`}
                                            style={{
                                                width: "110px",
                                                height: "85px",
                                                objectFit: "cover",
                                                borderRadius: "8px",
                                            }}
                                        />
                                    ))}
                                </div>
                            )}

                            <p>
                                {existingProjectFiles.length} additional
                                image(s) selected
                            </p>

                            <button
                                type="submit"
                                disabled={uploadingExistingProject}
                            >
                                {uploadingExistingProject
                                    ? "Uploading Images..."
                                    : "Upload Images to Selected Project"}
                            </button>

                            {existingProjectMessage && (
                                <p>{existingProjectMessage}</p>
                            )}
                        </form>
                    </div>

                    {/* Existing Projects and Galleries */}
                    <div className="admin-form" style={{ marginTop: "30px" }}>
                        <h3>Existing Projects and Galleries</h3>

                        {projectsLoading && <p>Loading projects...</p>}

                        {projectsError && (
                            <p style={{ color: "red" }}>{projectsError}</p>
                        )}

                        {!projectsLoading && projects.length === 0 && (
                            <p>No database projects found.</p>
                        )}

                        {projects.map((project) => {
                            const projectImages =
                                project.images?.length > 0
                                    ? project.images
                                    : project.image
                                        ? [{ url: project.image, _id: null }]
                                        : [];

                            return (
                                <div
                                    key={project._id}
                                    style={{
                                        border: "1px solid #ddd",
                                        borderRadius: "10px",
                                        padding: "18px",
                                        marginBottom: "20px",
                                    }}
                                >
                                  
{editingProjectId === project._id ? (
    <div style={{ marginBottom: "20px" }}>
        <h4>Edit Existing Project</h4>

        <label>Project Title</label>
        <input
            type="text"
            value={editProjectTitle}
            onChange={(e) => setEditProjectTitle(e.target.value)}
            placeholder="Project title"
        />

        <label>Category</label>
        <input
            type="text"
            value={editProjectCategory}
            onChange={(e) => setEditProjectCategory(e.target.value)}
            placeholder="Project category"
        />

        <label>Description</label>
        <textarea
            value={editProjectDescription}
            onChange={(e) => setEditProjectDescription(e.target.value)}
            placeholder="Project description"
            rows={3}
        />

        <label>Display Order</label>
        <input
            type="number"
            value={editProjectOrder}
            onChange={(e) => setEditProjectOrder(e.target.value)}
        />

        <button
            type="button"
            onClick={() => handleUpdateProject(project._id)}
            disabled={updatingProject}
        >
            {updatingProject ? "Saving..." : "Save Changes"}
        </button>

        <button
            type="button"
            onClick={() => {
                setEditingProjectId(null);
                setEditProjectMessage("");
            }}
        >
            Cancel
        </button>

        {editProjectMessage && <p>{editProjectMessage}</p>}
    </div>
) : (
    <>
        <h3>{project.title}</h3>
        <p>{project.category}</p>

        <button
            type="button"
            onClick={() => handleEditProject(project)}
        >
            Edit Project
        </button>
    </>
)}


                                    <div
                                        style={{
                                            display: "flex",
                                            flexWrap: "wrap",
                                            gap: "12px",
                                            margin: "15px 0",
                                        }}
                                    >
                                        {projectImages.map((image, index) => {
                                            const imageUrl =
                                                typeof image === "string"
                                                    ? image
                                                    : image.url || image.image || image.secure_url;

                                            const imageId =
                                                typeof image === "object"
                                                    ? image._id
                                                    : null;

                                            return (
                                                <div
                                                    key={imageId || index}
                                                    style={{
                                                        width: "140px",
                                                        border: "1px solid #ddd",
                                                        borderRadius: "8px",
                                                        padding: "6px",
                                                    }}
                                                >
                                                    <img
                                                        src={imageUrl}
                                                        alt={`${project.title} ${index + 1}`}
                                                        style={{
                                                            width: "100%",
                                                            height: "100px",
                                                            objectFit: "cover",
                                                            borderRadius: "6px",
                                                        }}
                                                    />

                                                    {imageId && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleDeleteGalleryImage(
                                                                    project._id,
                                                                    imageId
                                                                )
                                                            }
                                                            style={{
                                                                width: "100%",
                                                                marginTop: "8px",
                                                                background: "#dc2626",
                                                                color: "#fff",
                                                            }}
                                                        >
                                                            Delete Image
                                                        </button>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <h4>Add More Images to This Project</h4>

                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        multiple
                                        onChange={(e) =>
                                            handleGalleryFileChange(
                                                project._id,
                                                e.target.files
                                            )
                                        }
                                    />

                                    {(galleryPreviews[project._id] || []).length > 0 && (
                                        <div
                                            style={{
                                                display: "flex",
                                                flexWrap: "wrap",
                                                gap: "10px",
                                                margin: "12px 0",
                                            }}
                                        >
                                            {galleryPreviews[project._id].map(
                                                (preview, index) => (
                                                    <img
                                                        key={index}
                                                        src={preview}
                                                        alt="New image preview"
                                                        style={{
                                                            width: "100px",
                                                            height: "75px",
                                                            objectFit: "cover",
                                                            borderRadius: "6px",
                                                        }}
                                                    />
                                                )
                                            )}
                                        </div>
                                    )}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleUploadGallery(project._id)
                                        }
                                        disabled={uploadingGallery[project._id]}
                                    >
                                        {uploadingGallery[project._id]
                                            ? "Uploading..."
                                            : "Upload Images"}
                                    </button>

                                    {galleryMessages[project._id] && (
                                        <p>{galleryMessages[project._id]}</p>
                                    )}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDeleteProject(project._id)
                                        }
                                        style={{
                                            marginTop: "15px",
                                            background: "#991b1b",
                                            color: "#fff",
                                        }}
                                    >
                                        Delete Entire Project
                                    </button>
                                </div>
                            );
                        })}
                    </div>


                </section>
                <button
    className="go-to-top-btn"
    onClick={() => window.scrollTo({
        top: 0,
        behavior: "smooth"
    })}
>
    ↑ Go to Top
</button>
            </main>
        </div>
    );
}

export default AdminDashboard;