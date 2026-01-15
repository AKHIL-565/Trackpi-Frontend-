import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link, useNavigate } from "react-router-dom";
import "../../CSS/footer.css";
import { Tooltip } from "react-tooltip";
import FooterSecondary from "./FooterSecondary";
import { useEffect } from "react";

function Footer() {
    const currentYear = new Date().getFullYear();

    const navigate = useNavigate();

    const handleNavigation = (path, hash) => {
        // Store the scroll position before navigating
        sessionStorage.setItem("scrollPosition", window.scrollY);
    
        navigate(path, { replace: false }); // Ensure browser history is updated
    
        setTimeout(() => {
            if (hash) {
                const section = document.querySelector(hash);
                if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                } else {
                    // If section is not found, update hash in URL manually
                    window.location.hash = hash;
                }
            }
        }, 300);
    };
    
    
    useEffect(() => {
        const restoreScrollPosition = () => {
            const savedPosition = sessionStorage.getItem("scrollPosition");
            if (savedPosition !== null) {
                setTimeout(() => {
                    window.scrollTo({ top: parseInt(savedPosition, 10), behavior: "smooth" });
                }, 100); // Delay to ensure DOM is rendered
            }
    
            if (window.location.hash) {
                setTimeout(() => {
                    const section = document.querySelector(window.location.hash);
                    if (section) {
                        section.scrollIntoView({ behavior: "smooth" });
                    }
                }, 100);
            }
        };
    
        window.addEventListener("popstate", restoreScrollPosition);
        restoreScrollPosition(); // Call it immediately in case of direct back press
    
        return () => {
            window.removeEventListener("popstate", restoreScrollPosition);
        };
    }, []);
    
    
    return (
        <div>
            <FooterSecondary />
            <footer className="px-[15px] sm:px-[45px] md:px-[60px] lg:px-[60px] xl:px-[65px] 2xl:px-[100px] lg:py-[30px] sm:py-[25px] py-[15px] text-dark pt-[10px] mx-auto lg:pt-[20px]  lg:pt-[50px] footerOuterMianDiv ">
                <div className="col my-auto h-max w-full">
                    <div className=" flex flex-wrap  justify-between xl:items-start lg:items-start mt-[0px] items-start lg:gap-[30px] sm:gap-[18px] md:gap-[24px] gap-[10px] footerMainDiv">
                        <div className="row justify-center xl:w-max lg:w-[33%] md:w-1/2 w-full flex gap-[25px] sm:gap-[32px] md:gap-[38px] lg:gap-[42px] footerFirstDiv sm:p-[10px] ">
                            <div className=" xl:!max-w-[423px] w-full  grid gap-[25px] p-0 ">
                                <div className="">
                                <img
    src="/assets/images/trackpil.png"
    alt="TrackPi Logo"
    className="img-fluid mx-auto w-[195px] sm:w-[215px] md:w-[185px] lg:w-[202px] xl:w-[270px] 2xl:w-[290px] !h-[87px] object-cover"
    loading="lazy"
/>

                                    <div className="text-[12px] sm:text-[13.5px] md:text-[15px] lg:text-[15px] xl:text-[18px] 2xl:text-[20px] text-justify font-medium footerParagraph">
                                        Empowering businesses to succeed through
                                        <a
                                            href="/business-consulting-services"
                                            // target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                color: "#FF9D00",
                                                fontWeight: "regular",
                                                textDecoration: "none",
                                            }}
                                        >
                                            {" "}
                                            expert guidance
                                        </a>
                                        &nbsp; and personalized solutions. Unlocking potential and achieving success.
                                    </div>
                                </div>
                                <div className="grid gap-[15px] sm:gap-[18px] md:gap-[20px] lg:22px] xl:gap-[25px] follow_us_footer ">
                                    <h3 className=" font-bold text-[16px] sm:text-[18px] md:text-[20px] lg:text-[20px] xl:text-[23px] 2xl:text-[26px]">
                                        Follow Us
                                    </h3>
                                    <div className="flex my-auto justify-between lg:gap-[25px] sm:gap-[25px] gap-[10px] flex-row footer_smedia">
                                        <Link
                                            data-tooltip-id="facebook-tooltip"
                                            data-tooltip-content="Facebook"
                                            data-tooltip-place="bottom"
                                            aria-label="Visit our Facebook page"
                                            onClick={() =>
                                                window.open(
                                                    "https://www.facebook.com/profile.php?id=61565947096778",
                                                    "_blank"
                                                )
                                            }
                                        >
                                            <img src="/assets/svg/fb.svg" alt="Facebook Logo" />
                                        </Link>
                                        <Link
                                            data-tooltip-id="youtube-tooltip"
                                            data-tooltip-content="Youtube"
                                            data-tooltip-place="bottom"
                                            aria-label="Visit our Youtube"
                                            onClick={() => window.open("https://www.youtube.com/@trackpi", "_blank")}
                                        >
                                            <img src="/assets/svg/yout.svg" alt="Youtube logo" />
                                        </Link>
                                        <Link
                                            data-tooltip-id="instagram-tooltip"
                                            data-tooltip-content="Instagram"
                                            data-tooltip-place="bottom"
                                            aria-label="Visit our Instagram"
                                            onClick={() =>
                                                window.open(
                                                    "https://www.instagram.com/trackpi_official?igsh=YmwyaHpzYXBueWJz",
                                                    "_blank"
                                                )
                                            }
                                        >
                                            <img src="/assets/svg/insta.svg" alt="Instagram Logo" />
                                        </Link>
                                        <Link
                                            data-tooltip-id="medium-tooltip"
                                            data-tooltip-content="Medium"
                                            data-tooltip-place="bottom"
                                            aria-label="Visit our Medium"
                                            onClick={() => window.open("https://medium.com/@trackpi", "_blank")}
                                        >
                                            <img src="/assets/svg/medium.svg" alt="Medium Logo" />
                                        </Link>
                                        <Link
                                            data-tooltip-id="linkedIn-tooltip"
                                            data-tooltip-content="LinkedIn"
                                            data-tooltip-place="bottom"
                                            aria-label="Visit our LinkedIn"
                                            onClick={() =>
                                                window.open(
                                                    "https://www.linkedin.com/company/trackpi-private-limited/?viewAsMember=true",
                                                    "_blank"
                                                )
                                            }
                                        >
                                            <img src="/assets/svg/linkedin.svg" alt="LinkedIn Logo" />
                                        </Link>
                                        <Link
                                            data-tooltip-id="quora-tooltip"
                                            data-tooltip-content="Quora"
                                            data-tooltip-place="bottom"
                                            aria-label="Visit our Quora"
                                            onClick={() =>
                                                window.open(
                                                    "https://www.quora.com/profile/Trackpi-Private-Limited",
                                                    "_blank"
                                                )
                                            }
                                        >
                                            <img src="/assets/svg/quora.svg" alt="Quora" />
                                        </Link>
                                        <Link
                                            data-tooltip-id="blogger-tooltip"
                                            data-tooltip-content="Blogger"
                                            data-tooltip-place="bottom"
                                             aria-label="Visit our Blogger"
                                            onClick={() => window.open("https://trackpi.blogspot.com/", "_blank")}
                                        >
                                            <img src="/assets/svg/blogger.svg" alt="Blogger" />
                                        </Link>
                                    </div>
                                    

                                </div>
                            </div>
                        </div>
                        <div className="w-max mb-0 grid gap-[10px] sm:gap-[12px] md:gap-[15px] lg:gap-[18px] xl:gap-[20px] 2xl:gap-[24px] footerResources">
                            <h5 className=" font-bold  text-[16px] sm:text-[18px] md:text-[20px] lg:text-[20px] xl:text-[23px]  2xl:text-[26px] mb-0">
                                Resources
                            </h5>
                            <ul className="list-unstyled font-medium  text-[12px] sm:text-[13.5px] md:text-[14px] lg:text-[14px] xl:text-[18px] 2xl:text-[20px] grid lg:gap-y-[14px] sm:gap-y-[12px] gap-y-[10px] mb-0">
                                <li>
                                <button
                                    onClick={() => handleNavigation("/about-trackpi", "")}
                                    className="text-dark cursor-pointer footerHoverUnderline"
                                    role="link"
                                    >
                                    About
                                    </button>
                                </li>
                                <li>
                                <a href="https://trackpi.blogspot.com/" target="_blank" rel="noopener noreferrer" className="text-dark footerHoverUnderline" aria-label="Read our latest blogs on TrackPi's official blog (opens in a new tab)">
                                 Blogs
                                 </a>
                                </li>
                                <li>
                                <a href="https://trackpi.org/" target="_blank" rel="noopener noreferrer" className="text-dark footerHoverUnderline"
                                aria-label="Visit TrackPi Careers page (opens in a new tab)">
                                 Careers
                                      </a>
                                </li>
                                <li>
                                    
                                <button 
                                onClick={() => handleNavigation("/creators", "")}
                                className="text-dark cursor-pointer footerHoverUnderline bg-transparent border-none"
                                aria-label="Navigate to Creators page"
                                role="link">
                                Creators
                                </button>

                                </li>
                                <li>
                                <button 
                                onClick={() => handleNavigation("/termsconditions", "")}
                                className="text-dark cursor-pointer footerHoverUnderline bg-transparent border-none"
                                aria-label="Navigate to Terms & Conditions page"
                                role="link">
                                Terms & Conditions
                                </button>

                                </li>
                            </ul>
                        </div>
                        <div className="xl:w-max lg:w-[20%] sm:w-max w-[50%] mb-0 grid gap-[10px] sm:gap-[12px] md:gap-[15px] lg:gap-[18px] xl:gap-[20px] 2xl:gap-[24px]  footerServices ms-[10px] sm:ms-0">
                            <h5 className=" font-bold text-[16px] sm:text-[18px] md:text-[20px] lg:text-[20px] xl:text-[23px]  2xl:text-[26px]  mb-0 text-left">
                                Services
                            </h5>
                            <ul className="list-unstyled font-medium text-[12px] sm:text-[13.5px] md:text-[14px] lg:text-[14px] xl:text-[18px] 2xl:text-[20px] grid lg:gap-y-[14px] sm:gap-y-[12px] gap-y-[10px] gap-x-[30px]   mb-0  ">
                                <li>
                                    <a
                                        onClick={() =>
                                            handleNavigation("/business-consulting-services", "#sales-outsourcing")
                                        }
                                        className="text-dark  cursor-pointer footerHoverUnderline"
                                    >
                                        Sales Outsourcing
                                    </a>
                                </li>
                                <li>
                                    <a
                                        onClick={() =>
                                            handleNavigation("/business-consulting-services", "#market-positioning")
                                        }
                                        className="text-dark  cursor-pointer footerHoverUnderline"
                                    >
                                        Market Positioning & Branding
                                    </a>
                                </li>
                                <li>
                                    <a
                                        onClick={() => handleNavigation("/business-consulting-services", "#sales-training")}
                                        className="text-dark  cursor-pointer footerHoverUnderline"
                                    >
                                        Sales Training Strategies
                                    </a>
                                </li>
                                <li>
                                    <a
                                        onClick={() =>
                                            handleNavigation("/business-consulting-services", "#operations-training")
                                        }
                                        className="text-dark  cursor-pointer footerHoverUnderline"
                                    >
                                        Operations Training & Strategies
                                    </a>
                                </li>
                                <li>
                                    <a
                                        onClick={() =>
                                            handleNavigation("/business-consulting-services", "#financial-consulting")
                                        }
                                        className="text-dark  cursor-pointer footerHoverUnderline"
                                    >
                                        Financial Consulting
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="w-full   lg:w-max sm:mt-0  join_us_div">
                            <div className="lg:grid md:flex  lg:gap-2  flex justify-between   joinInput ">
                                <div className="grid  gap-[10px] sm:gap-[12px] md:gap-[15px] lg:gap-[18px] xl:gap-[20px] 2xl:gap-[24px]  w-full text-[12px] sm:text-[13.5px] md:text-[14px] lg:text-[14px] xl:text-[18px] 2xl:text-[20px] join_div_right">
                                    <div className=" font-bold text-[16px] sm:text-[18px] md:text-[20px] lg:text-[20px] xl:text-[23px]  2xl:text-[26px]">
                                        Contact
                                    </div>
                                    <div className="grid lg:gap-y-[14px] sm:gap-y-[12px] gap-y-[10px]">
                                        <div className="d-flex ">
                                            <img
                                                className="xl:h-[30px] md:h-[27px] sm:h-[24px] h-[20px] xl:w-[30px] md:w-[27px] sm:w-[24px] w-[20px]"
                                                src="/assets/svg/phone.svg"
                                                alt="Phone-Icon"
                                            />
                                            <span className="ms-[10px] sm:ms-[20px] font-medium text-[#0A0A0A]">
                                                +91 80781 79646
                                            </span>
                                        </div>
                                        <div className="d-flex">
                                            <img
                                                className="xl:h-[30px] md:h-[27px] sm:h-[24px] h-[20px] xl:w-[30px] md:w-[27px] sm:w-[24px] w-[20px]"
                                                src="/assets/svg/mail.svg"
                                                alt="Email-Icon"
                                            />
                                            <a
                                                href="mailto:operations@trackpi.in"
                                                target="_blank"
                                                className="text-decoration-none ms-[10px] sm:ms-[20px] font-medium text-[#0A0A0A]"
                                            >
                                                operations@trackpi.in
                                            </a>
                                        </div>
                                        <div className="grid  sm:w-max w-full join_div_left">
                                            <div className="font-bold grid sm:items-end ">
                                                <div className="flex 2xl:w-[400px] xl:w-[240px] lg:w-[220px]   w-full footerForm footerInput1 items-start lg:mt-0">
                                                    <img
                                                        className="xl:h-[30px] md:h-[27px] sm:h-[24px] h-[20px] xl:w-[30px] md:w-[27px] sm:w-[24px] w-[20px]"
                                                        src="/assets/images/circle.png"
                                                        alt="location - icon"
                                                    />
                                                    <div className="text-[12px] sm:text-[13.5px] md:text-[14px] lg:text-[14px] xl:text-[18px] 2xl:text-[20px] font-medium ms-[10px] sm:ms-[20px] addressFooter">
                                                        Trackpi Private Limited, 10E BCG Tower, Opp. CSEZ, Seaport-Airport
                                                        Rd, Kakkanad, Kochi, Kerala - 682037, India
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
            <hr className="m-0 " />
            <Row className=" ">
                <Col className="text-center font-medium text-[8px] sm:text-[10px] md:text-[12px] lg:text-[14px] !my-[5px] !sm:my-[7px] !md:my-[10px] !lg:my-[12px] !xl:my-[15px]">
                    © {currentYear} TrackPi Private Limited. All rights reserved.
                </Col>
            </Row>
            <Tooltip id="medium-tooltip" />
            <Tooltip id="facebook-tooltip" />
            <Tooltip id="instagram-tooltip" />
            <Tooltip id="linkedIn-tooltip" />
            <Tooltip id="blogger-tooltip" />
            <Tooltip id="quora-tooltip" />
            <Tooltip id="youtube-tooltip" />
        </div>
    );
}

export default Footer;
