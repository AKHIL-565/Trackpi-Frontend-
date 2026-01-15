import { useState, useEffect } from 'react'
import JobFairReg from './JobFairReg';
import { IoCallOutline, IoMailOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';

import '../../CSS/JobFair/popupclose.css'


const PopupClose = () => {
  const [isOpen, setIsOpen] = useState(false)

  const nav = useNavigate()
  useEffect(() => {
    setIsOpen(true);
  }, []);

  const handleClose = () => {
    // setIsOpen(false);
    // if (onClose) onClose();
    nav('/')
  };


  return (
    <>
      <JobFairReg />

      {/* Show the popup conditionally */}
      {isOpen && (
        <div className="custom-pop-overlay">
          <div className="custom-pop-box">
            <h2 className="fw-bold hht1">Great News! We've Locked in</h2>
            <h4 className="fw-bold text-center hht2">Your Spot for the Job Fair.</h4>
            <p className='hht3'>
              Thanks for signing up.We hope you have picked out the free gifts you want.You'll get an email in the next 48 hours with all the info you need about the job fair and the gifts you chose.
            </p>
            <h3 className='fw-bold hht4'>Thank you for choosing Trackpi - We'are here to help you grow</h3>
            <p className="footer-text fw-bold text-center">
              Your Stragetic Growth Partner
            </p>
            <div className="contact-info d-flex flex-row">
              <p className="mb-1 d-flex align-items-center gap-1 justify-content-md-end justify-content-center">
                <IoCallOutline /> <span>+91 8078179646</span>
              </p>
              <p className="mb-0 ms-3 d-flex align-items-center gap-1 justify-content-md-end justify-content-center">
                <IoMailOutline /> <span>operations@trackpi.in</span>
              </p>
            </div>
            <div className="d-flex justify-content-center mt-5">
              <button className="btn-warning fw-bold bt1" onClick={handleClose} >
                close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default PopupClose
