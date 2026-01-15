import { Row, Col, Container } from 'react-bootstrap';
import { IoCallOutline, IoMailOutline } from "react-icons/io5";
import "../../CSS/JobFair/header.css";

function HeaderSection() {
    return (
        <>
            {/* Mobile Header */}
            <div className="mobile-header d-md-none d-flex justify-content-between align-items-center ">
                <img src="/assets/images/trackpil.png" alt="TrackPi Job Fair Logo" className="mobile-logo-img" />
                <div className="mobile-header-content text-white ">
                    <h6 className="mobile-partner-text fw-bold">Your Strategic Growth Partner</h6>
                    <div className="contact-m-info d-flex  fw-bold">
                        <p className="mb-1 d-flex align-items-center gap-1">
                            <IoCallOutline /> <span>+91 8078179646</span>
                        </p>
                        <p className="mb-0 d-flex align-items-center gap-1">
                            <IoMailOutline /> <span>operations@trackpi.in</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Desktop Header */}
            <Container fluid className="header-section px-3 px-md-5 mt-4">
                <Row className="d-flex justify-content-between align-items-center mb-2">
                    {/* Title */}
                    <Col md={6} className="text-md-start">
                        <h5 className="t1 ms-1">Join TRACKPI'S <span className="highlight">Online</span></h5>
                        <h1 className="t2 d-flex">JOB <span className="highlight">FAIR</span></h1>
                    </Col>

                    {/* Logo & Contact Info */}
                    <Col md={3} className="responsive-contact-col text-md-end text-center d-none d-md-block">
  <div className="d-flex flex-column align-items-center me-4">
    <img src="/assets/images/trackpil.png" alt="TrackPi Job Fair Logo" className="desktop-logo-lg" />
    <h6 className="fw-bold ht1">Your Strategic Growth Partner</h6>
  </div>
  <div className="contact-info d-flex flex-row align-items-center justify-content-center me-3">
    <p className="d-flex align-items-center ht2">
      <IoCallOutline className="fs-4" />
      <span className="fs-6 fw-bold">+91 8078179646</span>
    </p>
    <p className="d-flex align-items-center ht2">
      <IoMailOutline />
      <span className='fw-bold'>operations@trackpi.in</span>
    </p>
  </div>
</Col>



                </Row>

                {/* Row for Description & Contact Info */}
                <Row className="d-flex justify-content-between align-items-center">
                    <Col lg={6} md={6} className="text-md-start ">
                        <h2 className="t3 ">Start Your Registration Process</h2>
                        <div className="t-text-wrapper">
                            <p className="t-text">
                                Sign up for our exclusive online job fair to recruit top professionals that can advance your company’s goals. 
                                Register and you will be able to access a variety of skilled individuals ready to help your business grow.
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    );
}

export default HeaderSection;