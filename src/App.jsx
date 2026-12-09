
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
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import "./App.css";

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

// SERVICES
const services = [
  {
    icon: <FiGrid />,
    title: "Modular Kitchen Design",
    description:
      "Beautiful and functional kitchen spaces designed around your lifestyle, storage needs and daily comfort.",
  },
  {
    icon: <FiLayers />,
    title: "False Ceiling Design",
    description:
      "Modern ceiling designs with elegant details and lighting to transform the look of your interiors.",
  },
  {
    icon: <FiDroplet />,
    title: "Luxury Bathroom Design",
    description:
      "Stylish bathroom interiors combining premium finishes, practical layouts and everyday comfort.",
  },
  {
    icon: <FiBox />,
    title: "Custom Wardrobe Design",
    description:
      "Smart wardrobe solutions with organised storage, attractive finishes and customised layouts.",
  },
  {
    icon: <FiHome />,
    title: "Complete Home Interiors",
    description:
      "Thoughtfully planned home interiors that bring together comfort, functionality and modern style.",
  },
  {
    icon: <FiMonitor />,
    title: "Living Room Interiors",
    description:
      "Welcoming living spaces designed with balanced layouts, beautiful finishes and thoughtful details.",
  },
  {
    icon: <FiTv />,
    title: "Designer TV Unit",
    description:
      "Contemporary TV units that combine attractive design with practical storage solutions.",
  },
  {
    icon: <FiSun />,
    title: "Pooja Room Design",
    description:
      "Peaceful and elegant pooja spaces designed with thoughtful details and beautiful finishes.",
  },
  {
    icon: <FiHeart />,
    title: "Bedroom Interior Design",
    description:
      "Comfortable bedroom spaces with coordinated colours, smart storage and relaxing interiors.",
  },
  {
    icon: <FiImage />,
    title: "Wall Decor & Panelling",
    description:
      "Creative wall treatments and decorative panelling that add character to your home.",
  },
  {
    icon: <FiTrendingUp />,
    title: "Staircase Interior Design",
    description:
      "Beautiful staircase designs that make an architectural feature of your interior space.",
  },
  {
    icon: <FiWind />,
    title: "Balcony Interior Design",
    description:
      "Make the most of your balcony with inviting layouts and practical design details.",
  },
];

// PROJECTS
const projects = [
  {
    title: "Modular Kitchen",
    category: "Kitchen Design",
    image: "/images/modular-kitchen.webp",
  },
  {
    title: "False Ceiling",
    category: "Ceiling Design",
    image: "/images/false-ceiling.webp",
  },
  {
    title: "Luxury Bathroom",
    category: "Bathroom Design",
    image: "/images/luxury-bathroom.webp",
  },
  {
    title: "Custom Wardrobe",
    category: "Storage Design",
    image: "/images/wardrobe.webp",
  },
  {
    title: "Home Interior",
    category: "Residential Interior",
    image: "/images/home-interior.webp",
  },
  {
    title: "Living Room",
    category: "Living Space",
    image: "/images/living-room.webp",
  },
  {
    title: "Designer TV Unit",
    category: "TV Unit Design",
    image: "/images/tv-unit.webp",
  },
  {
    title: "Pooja Room",
    category: "Pooja Room Design",
    image: "/images/pooja-room.webp",
  },
  {
    title: "Bedroom Interior",
    category: "Bedroom Design",
    image: "/images/bedroom.webp",
  },
  {
    title: "Wall Decor",
    category: "Wall Design",
    image: "/images/wall-decor.webp",
  },
  {
    title: "Staircase Interior",
    category: "Staircase Design",
    image: "/images/staircase.webp",
  },
  {
    title: "Balcony Interior",
    category: "Balcony Design",
    image: "/images/balcony.webp",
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  const discoverRef = useRef(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setDiscoverOpen(false);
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

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const message = formData.get("message");

    const whatsappMessage = `Hello Birendra Interior!

Name: ${name}
Phone: ${phone}
Email: ${email}
Project Details: ${message}

I would like to discuss my interior design requirements.`;

    const whatsappURL = `https://wa.me/917873133497?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setFormStatus(
      "Your enquiry is ready. Please press Send in WhatsApp to complete it."
    );

    event.currentTarget.reset();
  };

  const [selectedService, setSelectedService] = useState("");

  const handleServiceEnquiry = () => {
    if (!selectedService) {
      alert("Please select an interior service.");
      return;
    }

    const message = `Hi, I'm interested in your ${selectedService} service. Please share more details.`;

    window.open(
      `https://wa.me/917873133497?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          <img src="/images/birendra-logo.webp" alt="Birendra Interior" />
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
          <source src="/images/interior-bg.mp4" type="video/mp4" />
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
            src="/images/about-interior.webp"
            alt="Modern interior design"
            loading="lazy"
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
          {services.map((service, index) => (
            <article
              className="service-card reveal"
              key={service.title}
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

                {services.map((service) => (
                  <option key={service.title} value={service.title}>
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
          {projects.map((project, index) => (
            <article
              className={`project-card project-${index + 1} reveal`}
              key={project.title}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />
                <div className="project-overlay">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <a href="#contact" aria-label={`Enquire about ${project.title}`}>
                    <FiArrowUpRight />
                  </a>
                </div>
              </div>
            </article>
          ))}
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
          <span className="section-label">LET'S CREATE SOMETHING BEAUTIFUL</span>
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
                src="/images/birendra-logo.webp"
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
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Birendra Interior. All rights reserved.
          </p>
          <a href="#home" className="back-to-top" aria-label="Back to top">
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
    </>
  );
}

export default App;
