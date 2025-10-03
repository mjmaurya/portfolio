import React, { useState, useEffect } from "react";
import "./Home.css";
import axios from "axios";
import TypingEffect from "../../components/TypingEffect/TypingEffect";
import Footer from "../../components/Footer/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faInstagram, faGithub, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";

const DYNAMIC_TEXTS = [
    "Turning Ideas into Code 💡!",
    "Full-Stack Developer 💻!",
    "Cloud & DevOps Learner ☁️!"
  ];
const PROJECTS = [
    {
        title: "KT-HIERARCH",
        description: "It provides a flexible way to display and manipulate hierarchical data, making it ideal for applications that require tree views or nested structures.",
        link: "https://www.npmjs.com/package/kt-hierarch"
    },
    {
        title: "PORTFOLIO BUILDER",
        description: "ONLINE PORTFOLIO BUILDER is a online tool. Here you can create your own Portfolio within 5 mitnus without any coding.",
        link: "https://github.com/mjmaurya/resume-website-builder"
    },
    {
        title: "YourArticle",
        description: "YourArticle is a blog website created using React,NodeJs and MongoDB. You can find here well written web technology articles.",
        image: "project3.png",
        link: "https://github.com/mjmaurya/myBlog"
    }
];
// skills array of object with name and icon
const SKILLS = [
    { name: "HTML5", icon: "html" },
    { name: "CSS3", icon: "css" },
    { name: "JavaScript", icon: "javascript" },
    { name: "React", icon: "react" },
    { name: "Angular", icon: "angular" },
    { name: "Node.js", icon: "nodejs" },
    { name: "Express.js", icon: "express" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "MySQL", icon: "mysql" },
    { name: "Git", icon: "git" },
    { name: "Docker", icon: "docker" },
    { name: "Kubernetes", icon: "kubernetes" },

];  

const Home = () => {
    const [articles, setArticles] = useState([]);
    const [articleLoading, setArticleLoading] = useState(true);
    const fetchArticles = async () => {
        try {
            // use axios to fetch articles from a public api
            let apiURL = 'https://codescript.in/wp-json/wp/v2/posts';
            const response = await axios.get(apiURL);
            setArticles(response.data.slice(0, 6)); // Get only the latest 3 articles
            setArticleLoading(false);
        } catch (error) {
            console.error("Error fetching articles:", error);
            setArticleLoading(false);
        }
    }
    useEffect(() => {
        fetchArticles();
      }, []);

    // useEffect(() => {
    //     const current = DYNAMIC_TEXTS[loopIndex % DYNAMIC_TEXTS.length];
    //     // fetchArticles();
    //     // Typing and deleting logic
    //     const handleTyping = () => {
    //         if (!isDeleting) {
    //             // typing forward
    //             setText(current.substring(0, text.length + 1));
    //             setTypingSpeed(150);
    //             if (text === current) {
    //                 setIsDeleting(true);
    //                 setTypingSpeed(2000); // pause before deleting
    //             }
    //         } else {
    //             // deleting backward
    //             setText(current.substring(0, text.length - 1));
    //             setTypingSpeed(100);
    //             if (text.length === 1) {
    //                 setIsDeleting(false);
    //                 setLoopIndex((prev) => prev + 1);
    //                 setTypingSpeed(500); // pause before typing next word
    //             }
    //         }
    //     };

    //     const timer = setTimeout(handleTyping, typingSpeed);

    //     return () => clearTimeout(timer); // cleanup on unmount
    // }, [text, isDeleting, loopIndex, typingSpeed]);
    
    return (
        <>
        <div className="container">
            <div className="hero-section section-devider row" id="home">

                <div className="col-md-6 headline-info d-flex align-items-center justify-content-center align-items-lg-start">
                    <TypingEffect DYNAMIC_TEXTS={DYNAMIC_TEXTS} speed={150}/>
                    <h1 className="display-3 text-white" style={{ fontWeight: 700 }}>
                        I build things for Web!
                    </h1>
                    <p className="lead text-white">
                    I am a versatile MEAN stack developer, building robust web apps from frontend to backend and deploying them to the cloud.
                    </p>
                    <a href="https://www.linkedin.com/in/mjmaurya/" className="btn btn-primary mt-3" style={{ width: "fit-content" }}>
                    Let's Create Together
                    </a>
                </div>

                <div className="col-md-6 d-flex justify-content-center mt-md-0 mt-3">
                    <img
                        src="profile.jpeg"
                        width={400}
                        alt="Profile"
                        className="img-fluid glowing-element rounded-circle mt-4"
                    />
                </div>
            </div>

            <div className="projects-section section-devider" id="projects">
                <h2 className="text-center mb-4" style={{ fontWeight: 700 }}>Personal Projects</h2>
                <div className="row mt-4 gy-4">
                    {PROJECTS.map((project) => (
                        <div key={project.title} className="col-md-4 d-flex">
                            <div className="project-card w-100">
                                <div className="d-flex article-desc flex-column">
                                    <h5 className="card-title">{project.title}</h5>
                                    <p className="card-text">{project.description}</p>
                                    <a href={project.link} style={{pointerEvents:project.disabled ? 'none': 'auto'}} className="custom-button" target="_blank" rel="noopener noreferrer">
                                        {project.linkText ? project.linkText : "View Project"}
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-4">
                    <a href="https://github.com/mjmaurya?tab=repositories" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                        View All Projects
                    </a>
                </div>
            </div>

            <div className="about-section section-devider row" id="about">
            <h2 className="text-center mb-4" style={{ fontWeight: 700 }}>About Me</h2>
                <div className="col-md-4 d-flex flex-column justify-content-center align-items-center">
                    <img
                        src="profile.jpeg"
                        alt="Coding Illustration"
                        className="img-fluid-about"
                        width={'80%'}
                    />
                </div>
                    <div className="col-md-8 d-flex flex-column">
                        <div className="container about-description">
                            <p style={{fontWeight:500, fontSize: '1.2rem'}}>Building Ideas into Digital Experiences | Full-Stack Developer</p>
                            <p style={{fontSize: '1rem', color: '#ccc'}}>
                                For me, code isn’t just logic — it’s a canvas for creativity, problem-solving, and innovation.
                                My goal is to build products that are not only functional but also delightful to use.
                            </p>

                            <div className="feature-list">
                                <div className="feature-item">
                                    <span className="feature-icon">🎨</span>
                                        <p className="feature-item-text"> <span>User-First Design:</span> I create intuitive and engaging interfaces using Angular & React, ensuring every interaction feels smooth and natural.</p>
                                </div>

                                <div className="feature-item">
                                    <span className="feature-icon">⚙️</span>
                                        <p className="feature-item-text"><span>Scalable Engineering:</span> With Node.js & Express, I build robust back-end systems that scale reliably to support growing needs.</p>
                                </div>

                                <div className="feature-item">
                                    <span className="feature-icon">🤖</span>
                                    <p className="feature-item-text"><span>Smart Integrations:</span> I love experimenting with AI, automation, and modern APIs to craft intelligent features that bring real value.</p>
                                </div>

                                <div className="feature-item">
                                    <span className="feature-icon">🌐</span>
                                    <p className="feature-item-text"><span>End-to-End Ownership</span>From brainstorming to deployment, I handle the full lifecycle of applications with a sharp eye for detail.</p>
                                </div>
                            </div>

                            <p className="closing">
                                👉 Whether it’s a startup idea or an enterprise platform, I thrive on building solutions that bridge imagination with reality.
                            </p>
                            <div className="social-icons">
                                <a href="mailto:import.manoj@gmail.com" target="_blank" className="icon email"><FontAwesomeIcon icon={faEnvelope}/></a>
                                <a href="https://www.linkedin.com/in/mjmaurya" target="_blank" className="icon linkedin"><FontAwesomeIcon icon={faLinkedin}/></a>
                                <a href="https://github.com/mjmaurya" target="_blank" className="icon github"><FontAwesomeIcon icon={faGithub}/></a>
                                <a href="https://instagram.com/mjmaurya143" target="_blank" className="icon instagram"><FontAwesomeIcon icon={faInstagram}/></a>
                                <a href="https://x.com/manojkushwaha__" target="_blank" className="icon twitter"><FontAwesomeIcon icon={faTwitter}/></a>
                            </div>
                        </div>
                    </div>
            </div>

            <div className="skills-section section-devider container" id="skills">
                <h2 className="text-center mb-4" style={{ fontWeight: 700 }}>My Skills</h2>
                <div className="row mt-4 gy-4 gx-4">
                    {SKILLS.map((skill) => (
                        <div key={skill.name} className="col-6 col-md-4 col-lg-3 d-flex">
                            <div className="skill-card d-flex flex-column align-items-center w-100">
                                <div className="skill-icon mb-2">
                                    <img
                                        src={`skills/${skill.icon}.png`}
                                        alt={skill.name}
                                        width={60}
                                        height={60}
                                    />
                                </div>
                                <h5>{skill.name}</h5>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="articles-section section-devider" id="articles">
                <h2 className="text-center mb-4" style={{ fontWeight: 700 }}>Latest Articles</h2>
                {articleLoading ? (
                    <p className="text-center">Loading articles...</p>
                ) : articles.length > 0 ? (
                    <div className="row mt-4 gy-4">
                        {articles.map((article) => (
                            <div key={article.id} className="col-md-4 d-flex">
                                <div className="article-card w-100">
                                    {article.yoast_head_json?.og_image?.[0]?.url ? (
                                        <img
                                            src={article.yoast_head_json?.og_image?.[0]?.url}
                                            className="card-img-top"
                                            onError={(e) => {
                                                e.target.onerror = null; // prevents infinite loop
                                                e.target.src = "default-article.jpg";
                                              }}
                                            alt={article.title.rendered}
                                        />
                                    ) : (
                                        <img
                                            src="default-article.jpg"
                                            className="card-img-top"
                                            alt="Default"
                                        />
                                    )}
                                    <div className="d-flex article-desc flex-column">
                                            <h5 className="card-title" dangerouslySetInnerHTML={{ __html: article.title.rendered }}></h5>
                                            {/* <p className="card-text" dangerouslySetInnerHTML={{ __html: article.excerpt.rendered }}></p> */}
                                        <a href={article.link} className="custom-button" target="_blank" rel="noopener noreferrer">
                                            Read More
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <></>
                )}
                <div className="text-center mt-4">
                    <a href="https://codescript.in" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                        View All Articles
                    </a>
                </div>
            </div>
        </div>
        <Footer/>
        </>
    );
};

export default Home;
