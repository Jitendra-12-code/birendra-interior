
import { useState, useEffect, useRef } from "react";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiGrid,
  FiLayers,
  FiDroplet,
  FiBox,
  FiHome,
  FiMonitor,
  FiTv,
  FiSun,
  FiImage,
  FiTrendingUp,
  FiWind,
  FiHeart,
  FiShield,
  FiMaximize,
  FiEye,
  FiCompass,
  FiUsers,
  FiClock,
  FiDollarSign,
  FiPhone,
  FiMail,
  FiCheckCircle,
  FiArrowUp,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import "./App.css";

const API_URL = "https://birendra-interior.onrender.com/api";

const serviceIconMap = {
  home: <FiHome />,
  grid: <FiGrid />,
  layers: <FiLayers />,
  droplet: <FiDroplet />,
  box: <FiBox />,
  monitor: <FiMonitor />,
  tv: <FiTv />,
  sun: <FiSun />,
  image: <FiImage />,
  wind: <FiWind />,
  heart: <FiHeart />,
  shield: <FiShield />,
  eye: <FiEye />,
  compass: <FiCompass />,
  users: <FiUsers />,
  clock: <FiClock />,
};

const imagePath = (file) =>
  `${import.meta.env.BASE_URL}images/${file}`;

// Normalize project titles so matching is consistent
const normalizeTitle = (title) =>
  String(title || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

// COUNTING ANIMATION
function CountUp({ target }) {
  const [count, setCount] = useState(0);
  const numberRef = useRef(null);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;

    let animationFrame;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const duration = 1800;
          let startTime = null;

          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;

            const progress = Math.min(
              (timestamp - startTime) / duration,
              1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easedProgress * target));

            if (progress < 1) {
              animationFrame = requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          animationFrame = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [target]);

  return <span ref={numberRef}>{count}</span>;
}

// ORIGINAL PROJECTS
const legacyProjects = [
  {
    title: "Modular Kitchen",
    category: "Kitchen Design",
    image: "modular-kitchen.webp",
  },
  {
    title: "False Ceiling",
    category: "Ceiling Design",
    image: "false-ceiling.webp",
  },
  {
    title: "Luxury Bathroom",
    category: "Bathroom Design",
    image: "luxury-bathroom.webp",
  },
  {
    title: "Custom Wardrobe",
    category: "Storage Design",
    image: "wardrobe.webp",
  },
  {
    title: "Home Interior",
    category: "Residential Interior",
    image: "home-interior.webp",
  },
  {
    title: "Living Room",
    category: "Living Space",
    image: "living-room.webp",
  },
  {
    title: "Designer TV Unit",
    category: "TV Unit Design",
    image: "tv-unit.webp",
  },
  {
    title: "Pooja Room",
    category: "Pooja Room Design",
    image: "pooja-room.webp",
  },
  {
    title: "Bedroom Interior",
    category: "Bedroom Design",
    image: "bedroom.webp",
  },
  {
    title: "Wall Decor",
    category: "Wall Design",
    image: "wall-decor.webp",
  },
  {
    title: "Staircase Interior",
    category: "Staircase Design",
    image: "staircase.webp",
  },
  {
    title: "Balcony Interior",
    category: "Balcony Design",
    image: "balcony.webp",
  },
];

// WHY CHOOSE US
const reasons = [
  {
    icon: <FiCompass />,
    title: "Personalized Designs",
    description:
      "Every space is planned around your preferences, lifestyle and individual requirements.",
  },
  {
    icon: <FiShield />,
    title: "Quality Focus",
    description:
      "We focus on careful workmanship and suitable materials for a lasting finish.",
  },
  {
    icon: <FiMaximize />,
    title: "Smart Space Planning",
    description:
      "We make thoughtful use of available space without compromising comfort or style.",
  },
  {
    icon: <FiEye />,
    title: "Attention to Detail",
    description:
      "From the overall layout to the smallest finish, every detail matters to us.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Modern Design Ideas",
    description:
      "We bring fresh design ideas together with practical solutions for everyday living.",
  },
  {
    icon: <FiUsers />,
    title: "Customer-Focused Approach",
    description:
      "We value your ideas and keep your requirements at the centre of the process.",
  },
  {
    icon: <FiClock />,
    title: "On-Time Project Handover",
    description:
      "We plan our work carefully and aim to complete projects within the agreed timeline.",
  },
  {
    icon: <FiDollarSign />,
    title: "Affordable Pricing",
    description:
      "We work towards practical design solutions that respect your planned budget.",
  },
];

// GET PROJECT IMAGES FROM DATABASE
const getDatabaseImages = (project) => {
  if (Array.isArray(project.images) && project.images.length > 0) {
    return [...project.images]
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((image, index) => ({
        url: image.url,
        id: image._id || image.publicId || `${project._id}-${index}`,
      }))
      .filter((image) => image.url);
  }

  if (project.image) {
    return [
      {
        url: project.image,
        id: `${project._id}-main`,
      },
    ];
  }

  return [];
};

// COMBINE ORIGINAL PROJECTS WITH DATABASE PROJECTS
const combineProjects = (databaseProjects) => {
  const matchedDatabaseIds = new Set();

  const originalProjects = legacyProjects.map((legacyProject) => {
    const matchingProject = databaseProjects.find(
      (databaseProject) =>
        normalizeTitle(databaseProject.title) ===
        normalizeTitle(legacyProject.title)
    );

    const originalImage = {
      url: imagePath(legacyProject.image),
      id: `original-${legacyProject.title}`,
    };

    if (!matchingProject) {
      return {
        ...legacyProject,
        galleryImages: [originalImage],
      };
    }

    matchedDatabaseIds.add(String(matchingProject._id));

    const uploadedImages = getDatabaseImages(matchingProject);

    return {
      ...legacyProject,
      databaseId: matchingProject._id,
      description: matchingProject.description || "",
      galleryImages: [
        originalImage,
        ...uploadedImages.filter(
          (uploadedImage) => uploadedImage.url !== originalImage.url
        ),
      ],
    };
  });

  // Add completely new database projects separately
  const newProjects = databaseProjects
    .filter(
      (databaseProject) =>
        !matchedDatabaseIds.has(String(databaseProject._id)) &&
        !legacyProjects.some(
          (legacyProject) =>
            normalizeTitle(legacyProject.title) ===
            normalizeTitle(databaseProject.title)
        )
    )
    .map((databaseProject) => ({
      title: databaseProject.title,
      category: databaseProject.category || "Interior Design",
      description: databaseProject.description || "",
      databaseId: databaseProject._id,
      galleryImages: getDatabaseImages(databaseProject),
    }))
    .filter((project) => project.galleryImages.length > 0);

  return [...originalProjects, ...newProjects];
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [databaseServices, setDatabaseServices] = useState([]);
  const [enquiryMessage, setEnquiryMessage] = useState("");

  // DATABASE PROJECTS
  const [databaseProjects, setDatabaseProjects] = useState([]);

  // PROJECT IMAGE SLIDER STATES
  const [projectImageIndexes, setProjectImageIndexes] = useState({});
  const [pausedProjectSliders, setPausedProjectSliders] = useState({});

  const discoverRef = useRef(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setDiscoverOpen(false);
  };

  // FETCH PROJECTS FROM BACKEND
  useEffect(() => {
    const controller = new AbortController();

    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_URL}/projects`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load projects");
        }

        const data = await response.json();

        setDatabaseProjects(
          Array.isArray(data.projects) ? data.projects : []
        );
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Project loading error:", error);
        }
      }
    };

    fetchProjects();

    return () => controller.abort();
  }, []);

  // FETCH SERVICES FROM DATABASE
  useEffect(() => {
    const controller = new AbortController();

    const fetchServices = async () => {
      try {
        const response = await fetch(`${API_URL}/services`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load services");
        }

        const data = await response.json();

        setDatabaseServices(
          Array.isArray(data.services) ? data.services : []
        );
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Service loading error:", error);
        }
      }
    };

    fetchServices();

    return () => controller.abort();
  }, []);

  // DISPLAY SERVICES FROM DATABASE ONLY
  const displayedServices = databaseServices.map((service) => ({
    ...service,
    icon: serviceIconMap[service.icon] || <FiHome />,
  }));

  // COMBINE ORIGINAL AND DATABASE PROJECTS
  const displayedProjects = combineProjects(databaseProjects);

  // AUTOMATIC PROJECT IMAGE SLIDER
  useEffect(() => {
    const sliderInterval = setInterval(() => {
      const projects = combineProjects(databaseProjects);

      setProjectImageIndexes((previousIndexes) => {
        const updatedIndexes = { ...previousIndexes };
        let changed = false;

        projects.forEach((project) => {
          const projectKey = String(
            project.databaseId || normalizeTitle(project.title)
          );

          const totalImages = project.galleryImages.length;

          if (totalImages > 1 && !pausedProjectSliders[projectKey]) {
            const currentIndex = previousIndexes[projectKey] || 0;

            updatedIndexes[projectKey] =
              (currentIndex + 1) % totalImages;

            changed = true;
          }
        });

        return changed ? updatedIndexes : previousIndexes;
      });
    }, 4500);

    return () => clearInterval(sliderInterval);
  }, [databaseProjects, pausedProjectSliders]);

  // MANUAL PREVIOUS / NEXT IMAGE
  const changeProjectImage = (projectKey, totalImages, direction) => {
    setProjectImageIndexes((previousIndexes) => {
      const currentIndex = previousIndexes[projectKey] || 0;

      return {
        ...previousIndexes,
        [projectKey]:
          (currentIndex + direction + totalImages) % totalImages,
      };
    });
  };

  // CLOSE DISCOVER WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        discoverRef.current &&
        !discoverRef.current.contains(event.target)
      ) {
        setDiscoverOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setDiscoverOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // CONTACT FORM SUBMISSION
  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const enquiryData = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    setFormStatus("Sending your enquiry...");

    try {
      const response = await fetch(`${API_URL}/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(enquiryData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to submit enquiry");
      }

      setFormStatus(
        "Enquiry submitted successfully! We will contact you soon."
      );

      form.reset();
      setEnquiryMessage("");
    } catch (error) {
      setFormStatus(
        error.message || "Something went wrong. Please try again."
      );
    }
  };

  // WHATSAPP SERVICE ENQUIRY
const handleServiceEnquiry = () => {
  if (!selectedService) {
    alert("Please select an interior service.");
    return;
  }

  setEnquiryMessage(
    `I'm interested in your ${selectedService} service. Please contact me with more details.`
  );

  document.getElementById("contact")?.scrollIntoView({
    behavior: "smooth",
  });
};
const handleProjectEnquiry = (projectTitle) => {
  setEnquiryMessage(
    `I'm interested in the ${projectTitle} project. Please contact me with more details.`
  );

  document.getElementById("contact")?.scrollIntoView({
    behavior: "smooth",
  });
};

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          <img
            src={imagePath("birendra-logo.webp")}
            alt="Birendra Interior"
          />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>

          {/* DISCOVER DROPDOWN */}
          <div
            className={`discover-menu ${discoverOpen ? "open" : ""}`}
            ref={discoverRef}
          >
            <button
              type="button"
              className="discover-btn"
              onClick={() => setDiscoverOpen(!discoverOpen)}
              aria-expanded={discoverOpen}
              aria-haspopup="true"
            >
              Discover <span>⌄</span>
            </button>

            <div className="discover-dropdown">
              <a href="#why-us" onClick={closeMenu}>Why Choose Us</a>
              <a href="#trust" onClick={closeMenu}>Our Numbers</a>
              <a href="#process" onClick={closeMenu}>Our Process</a>
              <a href="#faq" onClick={closeMenu}>FAQ</a>
            </div>
          </div>

          <a href="#contact" onClick={closeMenu}>Contact</a>

          <a
            href="#contact"
            className="nav-cta"
            onClick={closeMenu}
          >
            Get a Quote <FiArrowUpRight />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero-section" id="home">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src={imagePath("interior-bg.mp4")}
            type="video/mp4"
          />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-label">
            INTERIOR DESIGN & CREATIVE SPACES
          </span>

          <h1>
            Design Your Home,
            <span> Define Your Lifestyle.</span>
          </h1>

          <p>
            We create beautiful, functional and thoughtfully designed
            interiors that make every space feel special.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore Our Works <FiArrowUpRight />
            </a>
            <a href="#contact" className="outline-btn">
              Contact Us <FiArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section section-padding" id="about">
        <div className="about-image reveal">
          <img
            src={imagePath("about-interior.webp")}
            alt="Modern interior design"
            loading="lazy"
            width="600"
            height="400"
          />
          <div className="about-image-caption">
            <span>DESIGN WITH PURPOSE</span>
          </div>
        </div>

        <div className="about-content reveal">
          <span className="section-label">ABOUT BIRENDRA INTERIOR</span>

          <h2 className="section-heading">
            Spaces That Reflect
            <span> Your Personality.</span>
          </h2>

          <p>
            At Birendra Interior, we believe every home deserves a
            thoughtful design. Our approach combines creativity,
            functionality and attention to detail to create spaces
            that feel comfortable and beautiful.
          </p>

          <p>
            From individual rooms to complete home interiors, we work
            to understand your vision and turn it into a space you
            will love living in.
          </p>

          <a href="#services" className="text-link">
            Discover Our Services <FiArrowUpRight />
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section section-padding" id="services">
        <div className="section-header reveal">
          <span className="section-label">WHAT WE DO</span>

          <h2 className="section-heading">
            Our Interior
            <span> Design Services.</span>
          </h2>

          <p>
            Thoughtful design solutions for every corner of your home.
          </p>
        </div>

        <div className="services-grid">
          {displayedServices.map((service, index) => (
            <article
              className="service-card reveal"
              key={service._id || service.title}
              style={{ "--service-index": index }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>

        {/* SERVICE ENQUIRY */}
        <div className="service-enquiry">
          <div className="service-enquiry-content">
            <span className="service-enquiry-label">
              START YOUR PROJECT
            </span>

            <h3>Looking for a particular interior service?</h3>

            <p>
              Select your preferred service and send us your enquiry.
              Let's create a beautiful space together.
            </p>

            <div className="service-enquiry-action">
              <select
                id="selected-service"
                name="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
              >
                <option value="">Choose Your Service</option>

                {displayedServices.map((service) => (
                  <option
                    key={service._id || service.title}
                    value={service.title}
                  >
                    {service.title}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleServiceEnquiry}
              >
                Enquire Now <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects-section section-padding" id="projects">
        <div className="section-header reveal">
          <span className="section-label">SELECTED WORK</span>

          <h2 className="section-heading">
            Spaces We've
            <span> Transformed.</span>
          </h2>

          <p>
            Explore a selection of interior design ideas and spaces.
          </p>
        </div>

        <div className="projects-grid">
          {displayedProjects.map((project, index) => {
            const galleryImages = project.galleryImages || [];

            const projectKey = String(
              project.databaseId || normalizeTitle(project.title)
            );

            const totalImages = galleryImages.length;

            const currentIndex = totalImages
              ? (projectImageIndexes[projectKey] || 0) % totalImages
              : 0;

            const currentImage = galleryImages[currentIndex];

            return (
              <article
                className={`project-card project-${index + 1} reveal`}
                key={project.databaseId || project.title}
                onMouseEnter={() =>
                  setPausedProjectSliders((previous) => ({
                    ...previous,
                    [projectKey]: true,
                  }))
                }
                onMouseLeave={() =>
                  setPausedProjectSliders((previous) => ({
                    ...previous,
                    [projectKey]: false,
                  }))
                }
                onFocus={() =>
                  setPausedProjectSliders((previous) => ({
                    ...previous,
                    [projectKey]: true,
                  }))
                }
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(event.relatedTarget)
                  ) {
                    setPausedProjectSliders((previous) => ({
                      ...previous,
                      [projectKey]: false,
                    }));
                  }
                }}
              >
                <div className="project-image">
                  {currentImage && (
                   <img
                       key={currentImage.id || currentImage.url}
                       src={currentImage.url}
                       alt={`${project.title} - Image ${currentIndex + 1}`}
                       loading="lazy"
                       width="600"
                       height="330"
                   />
                  )}

                  {/* PREVIOUS BUTTON */}
                  {totalImages > 1 && (
                    <button
                      type="button"
                      className="project-slider-arrow project-slider-prev"
                      aria-label={`Previous image for ${project.title}`}
                      onClick={() =>
                        changeProjectImage(
                          projectKey,
                          totalImages,
                          -1
                        )
                      }
                    >
                      <FiChevronLeft />
                    </button>
                  )}

                  {/* NEXT BUTTON */}
                  {totalImages > 1 && (
                    <button
                      type="button"
                      className="project-slider-arrow project-slider-next"
                      aria-label={`Next image for ${project.title}`}
                      onClick={() =>
                        changeProjectImage(
                          projectKey,
                          totalImages,
                          1
                        )
                      }
                    >
                      <FiChevronRight />
                    </button>
                  )}

                  {/* IMAGE COUNTER */}
                  {totalImages > 1 && (
                    <div className="project-slider-counter">
                      {currentIndex + 1} / {totalImages}
                    </div>
                  )}

                  <div className="project-overlay">
                    <span>{project.category}</span>
                    <h3>{project.title}</h3>

                   <a
  href="#contact"
  aria-label={`Enquire about ${project.title}`}
  onClick={() => handleProjectEnquiry(project.title)}
>
  <FiArrowUpRight />
</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-bottom reveal">
          <p>Have a space waiting for a transformation?</p>

          <a href="#contact" className="text-link">
            Start Your Project <FiArrowUpRight />
          </a>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section section-padding" id="why-us">
        <div className="section-header reveal">
          <span className="section-label">THE BIRENDRA DIFFERENCE</span>

          <h2 className="section-heading">
            Why Choose
            <span> Birendra Interior?</span>
          </h2>

          <p>
            A thoughtful approach to design, planning and execution.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason, index) => (
            <article
              className="why-card reveal"
              key={reason.title}
              style={{ "--reason-index": index }}
            >
              <div className="why-icon">{reason.icon}</div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* WHY TRUST - ANIMATED STATISTICS */}
      <section className="trust-section section-padding" id="trust">
        <div className="trust-heading reveal">
          <span className="section-label">BUILT ON TRUST</span>

          <h2 className="section-heading">
            Why Trust <span>Birendra Interior?</span>
          </h2>

          <p>
            Creating beautiful spaces through thoughtful design,
            quality craftsmanship and customer satisfaction.
          </p>
        </div>

        <div className="trust-stats">
          {[
            {
              number: 250,
              suffix: "+",
              label: "Homes Delivered",
            },
            {
              number: 15,
              suffix: "+",
              label: "Interior Experts",
            },
            {
              number: 300,
              suffix: "+",
              label: "Projects Completed",
            },
            {
              number: 5,
              suffix: "★",
              label: "Customer Experience",
            },
          ].map((stat, index) => (
            <div
              className="trust-stat reveal"
              key={stat.label}
              style={{ "--stat-index": index }}
            >
              <h3>
                <CountUp target={stat.number} />
                {stat.suffix}
              </h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR WORK PROCESS */}
      <section className="process-section section-padding" id="process">
        <div className="process-heading reveal">
          <span className="section-label">HOW WE WORK</span>

          <h2 className="section-heading">
            From Vision
            <span> To Reality.</span>
          </h2>

          <p>
            Every beautiful space begins with an idea. Our simple process
            helps turn your vision into a thoughtfully designed space.
          </p>
        </div>

        <div className="process-timeline">
          {[
            {
              number: "01",
              title: "Consultation",
              description:
                "We understand your ideas, requirements, lifestyle and budget.",
            },
            {
              number: "02",
              title: "Design & Concept",
              description:
                "We develop creative design concepts that match your vision.",
            },
            {
              number: "03",
              title: "Planning & Selection",
              description:
                "We plan the space and select suitable materials, colours and finishes.",
            },
            {
              number: "04",
              title: "Execution",
              description:
                "Our team brings the approved design to life with attention to detail.",
            },
            {
              number: "05",
              title: "Final Handover",
              description:
                "We complete the project and present your transformed space.",
            },
          ].map((step, index) => (
            <div
              className="process-step"
              key={step.number}
              style={{ "--step-index": index }}
            >
              <div className="process-marker">
                <span>{step.number}</span>
              </div>

              <div className="process-card">
                <span className="process-small-label">
                  STEP {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="process-bottom">
          <p>Have a project in mind?</p>
          <a href="#contact">
            Let's Discuss Your Project <FiArrowUpRight />
          </a>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section section-padding" id="faq">
        <div className="faq-container">
          <div className="faq-heading">
            <span className="section-label">08 — COMMON QUESTIONS</span>

            <h2>
              Frequently Asked <span>Questions</span>
            </h2>

            <p>
              Everything you need to know before starting your
              interior design journey with us.
            </p>
          </div>

          <div className="faq-list">
            {[
              {
                question: "How much does a home interior project cost?",
                answer:
                  "The cost depends on your space, design requirements, materials and customization. Contact us for a personalized quotation.",
              },
              {
                question: "How long does an interior project take?",
                answer:
                  "Project duration depends on the size and complexity of the work. We discuss the estimated timeline with you before starting.",
              },
              {
                question: "Do you provide customized interior designs?",
                answer:
                  "Yes! We create customized designs based on your lifestyle, preferences, available space and budget.",
              },
              {
                question: "Which materials do you use?",
                answer:
                  "We select suitable materials and finishes according to your design requirements, quality expectations and budget.",
              },
              {
                question: "Do you provide a free consultation?",
                answer:
                  "Contact our team to discuss your requirements and consultation options for your interior project.",
              },
              {
                question: "How can I book an interior design service?",
                answer:
                  "Simply contact us through WhatsApp or our contact form. Our team will connect with you to discuss your project.",
              },
            ].map((item, index) => (
              <details className="faq-item" key={index}>
                <summary>
                  <span>{item.question}</span>
                  <span className="faq-icon">+</span>
                </summary>

                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section section-padding" id="contact">
        <div className="contact-content reveal">
          <span className="section-label">
            LET'S CREATE SOMETHING BEAUTIFUL
          </span>

          <h2 className="section-heading">
            Let's Talk About
            <span> Your Dream Space.</span>
          </h2>

          <p>
            Tell us about your project. We'd love to understand your
            ideas and help you plan your space.
          </p>

          <div className="contact-details">
            <a href="tel:+917873133497">
              <span><FiPhone /></span>
              <div>
                <small>CALL US</small>
                <strong>+91 7873133497</strong>
              </div>
            </a>

            <a href="mailto:birendrajena52@gmail.com">
              <span><FiMail /></span>
              <div>
                <small>EMAIL US</small>
                <strong>birendrajena52@gmail.com</strong>
              </div>
            </a>
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <h3>Start Your Project</h3>
          <p>Share a few details and we'll get in touch.</p>

          <div className="form-group">
            <label htmlFor="contact-name">Your Name</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-phone">Phone Number</label>
            <input
              type="tel"
              id="contact-phone"
              name="phone"
              autoComplete="tel"
              placeholder="Enter your phone number"
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">Email Address</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              autoComplete="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">Project Details</label>
            <textarea
              id="contact-message"
              name="message"
              rows="4"
              autoComplete="off"
              placeholder="Tell us about your project..."
              required
              value={enquiryMessage}
              onChange={(e) => setEnquiryMessage(e.target.value)}
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Send Enquiry <FiArrowUpRight />
          </button>

          {formStatus && (
            <p className="form-status">
              <FiCheckCircle /> {formStatus}
            </p>
          )}
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home">
              <img
                src={imagePath("birendra-logo.webp")}
                alt="Birendra Interior"
              />
            </a>

            <p>
              Thoughtful interior design, beautiful spaces and
              quality craftsmanship for your home.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h4>Contact</h4>
            <a href="tel:+917873133497">+91 7873133497</a>
            <a href="mailto:birendrajena2021@gmail.com">
              birendrajena52@gmail.com
            </a>
            <a
              href="https://www.instagram.com/birendrainterior2025/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>
          <div className="footer-links">
           <h4>Service Location</h4>
          <p>Jajapur, Odisha</p>
         </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Birendra Interior. All rights reserved.
          </p>

          <a
            href="#home"
            className="back-to-top"
            aria-label="Back to top"
          >
            <FiArrowUp />
          </a>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/917873133497"
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp />
      </a>
      <a
  href="https://www.instagram.com/birendrainterior2025/"
  className="instagram-float"
  target="_blank"
  rel="noreferrer"
  aria-label="Follow us on Instagram"
>
  <FaInstagram />
</a>
    </>
  );
}

export default App;
