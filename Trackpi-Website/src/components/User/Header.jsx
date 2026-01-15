import { useState, useEffect,useRef } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "/assets/images/trackpi_logo_one.webp";
import "../../CSS/header.css";

function Header() {
    const [showNavbar, setShowNavbar] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [showBusiness, setShowBusiness] = useState(false);
    const [showServices, setShowServices] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <=768);
        };

        handleResize(); // run once on mount
        window.addEventListener("resize", handleResize)
    }, [])


      // Use useRef to persist timeout IDs across renders
      const servicesTimeout = useRef(null);
      const businessTimeout = useRef(null);
    //   useRef dropdown close
        const  dropdownRef = useRef();

    useEffect(() => {
        return () => {
            clearTimeout(servicesTimeout.current);
            clearTimeout(businessTimeout.current);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= 0) {
                setShowNavbar(true);
            } else {
                setShowNavbar(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleNavigation = (path, hash) => {
        setExpanded(false);
        navigate(path);
        setTimeout(() => {
            const section = document.querySelector(hash);
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }, 300);
    };

    //dropdown close in when click outside
    useEffect(() => {
        const handleClickOutSide = (e) => {
            if(dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowServices(false)
                setShowBusiness(false)
            }
        };

        document.addEventListener("mousedown", handleClickOutSide);
        return () => document.removeEventListener("mousedown", handleClickOutSide);
    }, [])

    const isActive = (path) => location.pathname === path;

    return (
        <>
            <Navbar
                expand="lg"
                className={`navbar px-md-2 font-bold text-base navbar-dark`}
                fixed="top"
                id="navbar"
                expanded={expanded}
                onToggle={(isExpanded) => setExpanded(isExpanded)}
            >
                <Container fluid>
                    <Navbar.Brand href="" className="flex items-center justify-center">
                    <Link to={"/"} className="flex items-center text-decoration-none p-1">
                            <img src={logo} alt="TrackPi Logo"  />
                        </Link>
                    </Navbar.Brand>
                    
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">
                            {location.pathname === "/" ? (
                                <Nav.Link
                                    as={Link}
                                    to="/"
                                    className={`me-2.5 ${isActive("/") ? "active" : ""}`}
                                    id="navlink"
                                    onClick={() => setExpanded(false)}
                                >
                                    HOME
                                </Nav.Link>
                            ) : null}
                            <Nav.Link
                                as={Link}
                                to="/about-trackpi"
                                className={`me-2.5 ${isActive("/about-trackpi") ? "active" : ""}`}
                                id="navlink"
                                onClick={() => setExpanded(false)}
                            >
                                ABOUT
                            </Nav.Link>

                            {/* Custom Dropdown for OUR SERVICES */}
                        <div
                        className="custom-dropdown-wrapper"
                        ref={dropdownRef}
                        onMouseEnter={() => {
                            if (!isMobile) {
                            setShowServices(true);
                            setShowBusiness(false);
                            }
                        }}
                        onMouseLeave={() => {
                            if (!isMobile) {
                            setShowServices(false);
                            setShowBusiness(false);
                            }
                        }}
                        >
                    <div
                        className="nav-link me-2.5 d-flex align-items-center gap-1"
                        id="navlink"
                        onClick={() => {
                        if (isMobile) {
                            setShowServices((prev) => !prev);
                            setShowBusiness(false);
                        }
                        }}
                    >
                        OUR SERVICES
                        <i className={`fa-solid fa-chevron-${showServices ? "up" : "down"}`}></i>
                    </div>

                            {showServices && (
                                <div className="custom-dropdown">
                                <div
                                    className="dropdown-item"
                                    onClick={() => handleNavigation("/business-consulting-services", "#sales-outsourcing")}
                                >
                                    Sales Outsourcing
                                </div>

                                {/* Business Consulting Sub Dropdown */}
                                <div
                                className="dropdown-item"
                                onClick={() => {
                                    if (isMobile) {
                                    setShowBusiness((prev) => !prev);
                                    }
                                }}
                                onMouseEnter={() => {
                                    if (!isMobile) {
                                    setShowBusiness(true);
                                    }
                                }}
                                onMouseLeave={() => {
                                    if (!isMobile) {
                                    setShowBusiness(false);
                                    }
                                }}
                                >
                                    Business Consulting →
                                    {showBusiness && (
                                    <div className="custom-sub-dropdown">
                                        <div className="dropdown-item" onClick={() => handleNavigation("/business-consulting-services", "#hiring")}>
                                        Hiring & Retention
                                        </div>
                                        <div className="dropdown-item" onClick={() => handleNavigation("/business-consulting-services", "#sales-training")}>
                                        Sales Training Strategies
                                        </div>
                                        <div className="dropdown-item" onClick={() => handleNavigation("/business-consulting-services", "#operations-training")}>
                                        Operation Training & Strategies
                                        </div>
                                        <div className="dropdown-item" onClick={() => handleNavigation("/business-consulting-services", "#market-positioning")}>
                                        Market Positioning & Branding
                                        </div>
                                        <div className="dropdown-item" onClick={() => handleNavigation("/business-consulting-services", "#risk-management")}>
                                        Risk Management
                                        </div>
                                        <div className="dropdown-item" onClick={() => handleNavigation("/business-consulting-services", "#financial-consulting")}>
                                        Financial Consulting
                                        </div>
                                        <div className="dropdown-item" onClick={() => handleNavigation("/business-consulting-services", "#asset-management")}>
                                        Asset Management
                                        </div>
                                        <div className="dropdown-item" onClick={() => handleNavigation("/business-consulting-services", "#it-services")}>
                                        IT Services
                                        </div>
                                    </div>
                                    )}
                                </div>
                                </div>
                            )}
                            </div>

                            <Nav.Link
                                href="/employee-verification"
                                className={`me-2.5 ${isActive("/employee-verification") ? "active" : ""}`}
                                id="navlink"
                                target="_blank"
                                 rel="noopener noreferrer"
                                onClick={() => setExpanded(false)}
                            >
                                EMPLOYEE VERIFICATION
                                <i className="fa-arrow-up-right-from-square fa-solid ms-1"></i>
                            </Nav.Link>
                            <Nav.Link
                                as={Link}
                                id="navlink"
                                to="/contact-us"
                                className={`${isActive("/contact-us") ? "active" : ""}`}
                                onClick={() => setExpanded(false)}
                            >
                                CONNECT US
                            </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    );
}

export default Header;
