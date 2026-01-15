
import { useRef,useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import "../../CSS/popup.css";

import { Link } from "react-router-dom";
import baseURL from "../../Api Services/baseURL";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ConnectUsPopup from "./ConnectUsPopup";
import { isValidNumber } from "libphonenumber-js";
// Add this import for tooltips
import { Tooltip } from "react-tooltip";

function PopUp({pageName}) {
    const [show, setShow] = useState(false);


    const [newDatas, setNewDatas] = useState({
        fullName: "",
        phone: "",
        email: "",
        location: "",
        info_from: "",
        message: "",
    });
    const [countryCode, setCountryCode] = useState("IN");
    const [phone, setPhone] = useState("");
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const [selectedOption, setSelectedOption] = useState("");
    const options = [
        { value: "socialMedia", label: "Social Media" },
        { value: "searchEngine", label: "Search Engine" },
        { value: "friendFamily", label: "Friend or Family" },
        { value: "advertisement", label: "Advertisement" },
        { value: "other", label: "Other" },
    ];


     // ADDED: New useRef hook to track the dropdown element
     const dropdownRef = useRef(null);
    
     // ADDED: New useEffect hook to handle clicks outside the dropdown
     useEffect(() => {
         function handleClickOutside(event) {
             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                 setIsOpen(false);
             }
         }
         
         // Add event listener when dropdown is open
         if (isOpen) {
             document.addEventListener("mousedown", handleClickOutside);
         }
         
         // Cleanup the event listener
         return () => {
             document.removeEventListener("mousedown", handleClickOutside);
         };
     }, [isOpen]);
    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleOptionClick = (option) => {
        setSelectedOption(option);
        setIsOpen(false);
    };

    useEffect(() => {
        const phoneInput = document.querySelector(".popupPhoneInput .react-tel-input input");
      
        if (phoneInput) {      
          if (errors.phone ) {
            phoneInput.style.boxShadow = "2px 2px 4px 0px rgba(220, 1, 20, 0.2), -2px 1px 4px 0px rgba(220, 1, 20, 0.2), 0px -2px 4px 0px rgba(220, 1, 20, 0.2)";
            phoneInput.style.border=".89px #DC0114B2 solid"
            phoneInput.style.color = "#DC0114";
          }
          else{
            phoneInput.style.boxShadow = "2px 2px 4px 0 #0A0A0A33, -2px 1px 4px 0 #0A0A0A33, 0px -2px 4px 0 #0A0A0A33";
            phoneInput.style.border="none"
            phoneInput.style.color = "#000";

          }
        }
      }, [errors.phone]);
      
      useEffect(() => {
        const formSubmitted = sessionStorage.getItem("formSubmitted");
        if (formSubmitted) {
            setShow(false); // Ensure the popup doesn't show if the form was submitted
            return;
        }
    
        const popupShown = sessionStorage.getItem(pageName);
        if (!popupShown) {
            const timer = setTimeout(() => {
                setShow(true);
            }, 20000);
            return () => clearTimeout(timer);
        }
    }, []);
    
    
    

    const handleClose = () => {
        setShow(false);
        sessionStorage.setItem(pageName, "true");
    };

    const handlePhoneChange = (value, country) => {
        if (!value) {
            setNewDatas({ ...newDatas, phone: "" });
            setErrors((prev) => ({ ...prev, phone: "Phone number is required" }));
            return;
        }
       
    const rawPhone = value.slice(country.dialCode.length); // Extract the actual 10-digit number
    const formattedPhone = `+${country.dialCode} ${rawPhone}`;
    

    setNewDatas({ ...newDatas, phone: formattedPhone });
    setCountryCode(country.countryCode.toUpperCase());
    setPhone(`${country.dialCode}${rawPhone}`);

    if (country.countryCode.toUpperCase() === "IN") {
        const isValidIndianNumber = /^(9|8|7|6)\d{9}$/.test(rawPhone);

        if (!isValidIndianNumber) {
            setErrors((prev) => ({ ...prev, phone: "Must start with 6, 7, 8, or 9 and be 10 digits long" }));
        } else {
            setErrors((prev) => ({ ...prev, phone: "" }));
        }
    } else {
        setErrors((prev) => ({ ...prev, phone: "" })); // No validation for other countries
    }
    };
    const validateForm = () => {
        let newErrors = {};
        
        if (!newDatas.fullName.trim()) {
            newErrors.fullName = "Name is required.";
        } else if (newDatas.fullName.length < 3 || newDatas.fullName.length === 0) {
            newErrors.fullName = "At least 3 letters required.";
        } else if (!/^[a-zA-Z\s]*$/.test(newDatas.fullName)) {
            newErrors.fullName = "Invalid name! (e.g., John Doe)";
        }
    
        if (!newDatas.email) {
            newErrors.email = "Email is required.";
        } else if (
            newDatas.email.length === 0 || 
            !/^[^\s@]+@[^\s@]+\.(com|net|org|in|[a-zA-Z]{3})$/.test(newDatas.email)
        ) {
            newErrors.email = "Invalid email format!";
        }
    
        if (!isValidNumber(`+${phone}`, countryCode)) {
            newErrors.phone = "Enter a valid phone number";
        }
    
        if (!newDatas.location) {
            newErrors.location = "Location is required.";
        }
    
        if (!newDatas.info_from) {
            newErrors.info_from = "Please select how you reached us.";
        }
    
        console.log("Validation Errors:", newErrors);  // Debugging step
        setErrors(newErrors);
    
        return Object.keys(newErrors).length === 0;
    };
    
    const addNewForm = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
    
        try {
            const response = await baseURL.post("/contactForm/formSubmit", newDatas, {
                headers: { "Content-Type": "application/json" },
            });
    
            if (response.status === 201) {
                setIsModalOpen(true);
                setNewDatas({
                    fullName: "",
                    phone: "91",
                    email: "",
                    location: "",
                    info_from: "",
                    message: "",
                });
                setPhone("");
                setSelectedOption("");
                setSubmitError(""); // Clear error on success
                sessionStorage.setItem("formSubmitted", "true");
    
                setTimeout(() => {
                    handleClose();
                }, 1000);
            }
        } catch (error) {
            console.error("Error adding form:", error);
    
            let errorMessage = "An unexpected error occurred. Please try again.";
    
            if (error.name === "ValidationError") {
                const errorMessages = Object.values(error.errors).map((err) => err.message);
                errorMessage = `Validation Error: ${errorMessages.join(", ")}`;
            } else if (error.response && error.response.data) {
                errorMessage = error.response.data.error || "An error occurred";
            } else if (error.request) {
                errorMessage = "No response received from the server.";
            } else {
                errorMessage = `Error: ${error.message}`;
            }
    
            setSubmitError(errorMessage); // Set error message
        }
    };
    
   

    return (
        <div>
            <Modal backdrop="static" dialogClassName="custom-modal " show={show} onHide={handleClose} size="lg" centered>
                <div className="grid gap-[20px] sm:gap-[21px] md:gap-[22px] lg:gap-[23px] xl:gap-[25px] p-[15px]  sm:p-[15px] md:p-[20px]  lg:p-[25px] xl:p-[30px]">
                    <div className="flex justify-between ">
                        <div className="h-[20px] sm:h-[25px] md:h-[30px] lg:h-[35px] xl:h-[40px]"></div>
                        <div className="text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] font-bold text-[#FF9D00]">
                            Connect With Us
                        </div>
                        <div className="cursor-pointer" onClick={handleClose}>
                            <img
                                className="h-[20px] sm:h-[25px] md:h-[30px] lg:h-[35px] xl:h-[40px] "
                                src="/assets/svg/closePopup.svg"
                                alt="close popup"
                               
                            />
                        </div>
                    </div>
                    <div className="popupForm sm:px-[15px] md:px-[20px]  lg:px-[25px] xl:px-[30px]">
                        <form
                            onSubmit={addNewForm}
                            className=" grid gap-[10px] sm:gap-[11px] md:gap-[12px] lg:gap-[14px] xl:gap-[15px]"
                        >
                            {submitError && (
    <div className="text-red-600 text-sm  mt-2">
        {submitError}
    </div>
)}

                        <div className="relative">
    <input
        className={`text-[10px] sm:text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 
                    px-[10px] py-[8px] sm:px-[12px] sm:py-[10px] md:px-[14px] md:py-[11px] 
                    lg:px-[15px] lg:py-[12px] h-[30px] sm:h-[32px] md:h-[35px] lg:h-[37px] xl:h-[40px] 
                    placeholder-gray-400 bg-white w-full relative
                    ${errors.fullName ? 'shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] border-[#DC0114B2] border-[.89px]' : 
                         'shadow-[2px_2px_4px_0_#0A0A0A33,_-2px_1px_4px_0_#0A0A0A33,0px_-2px_4px_0px_#0A0A0A33]'
                    }
                    `}
        value={newDatas.fullName}
        onChange={(e) => { 
            let value = e.target.value;
            setNewDatas({ ...newDatas, fullName: e.target.value });
            if (!value.trim()) {
                setErrors((prev) => ({ ...prev, fullName: "Name is required." }));
            } else if (value.length < 3) {
                setErrors((prev) => ({ ...prev, fullName: "At least 3 letters required." }));
            } else if (!/^[a-zA-Z\s]*$/.test(value)) {
                setErrors((prev) => ({ ...prev, fullName: "Invalid name! (e.g., John Doe)" }));
            } else {
                setErrors((prev) => {
                    const newErrors = { ...prev };
                    delete newErrors.fullName;
                    return newErrors;
                });
            }
          
         }}
        type="text"
        placeholder="Name"
    />
    {errors.fullName && (
        <span className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">
            {errors.fullName}
        </span>
    )}
</div>

<div className="relative">
    <input
        className={`text-[10px] sm:text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 
                    px-[10px] py-[8px] sm:px-[12px] sm:py-[10px] md:px-[14px] md:py-[11px] 
                    lg:px-[15px] lg:py-[12px] h-[30px] sm:h-[32px] md:h-[35px] lg:h-[37px] xl:h-[40px] 
                    placeholder-gray-400 bg-white w-full relative
                    ${ errors.email
                        ? 'shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] border-[#DC0114B2] border-[.89px]'
                        : 'shadow-[2px_2px_4px_0_#0A0A0A33,_-2px_1px_4px_0_#0A0A0A33,0px_-2px_4px_0px_#0A0A0A33]'
                    }`}
        value={newDatas.email}
        onChange={(e) => {
            let value = e.target.value;

            value = value.replace(/\s/g, "");
            if (value.includes("@")) {
                const match = value.match(/\.(\w+)$/);
                if (match) {
                    const extension = match[1];
                    if (extension.length > 2 && extension.startsWith("in")) {
                        value = value.replace(/(\.in)\w+/g, "$1");
                    } else if (extension.length > 3) {
                        value = value.replace(/(\.\w{3})\w+/g, "$1");
                    }
                }
            }
            
            setNewDatas({ ...newDatas, email: value });
            if (touched.email) {
                if (!value) {
                    setErrors((prev) => ({ ...prev, email: "Email is required." }));
                } else if (!/^[^\s@]+@[^\s@]+\.(com|net|org|in|[a-zA-Z]{3})$/.test(value)) {
                    setErrors((prev) => ({ ...prev, email: "Invalid email format!" }));
                } else {
                    setErrors((prev) => {
                        const newErrors = { ...prev };
                        delete newErrors.email;
                        return newErrors;
                    });
                }
            }
           
        }}
        onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
        type="text"
        placeholder="Email"
    />

    {errors.email && (
        <span className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">
             {errors.email}
        </span>
    )}
</div>

                            <div className="w-full popupPhoneInput relative">
                                <PhoneInput
                                    value={newDatas.phone}
                                    country={"in"}
                                    enableSearch={true}
                                    onChange={(value, country) => {
                                        handlePhoneChange(value, country);
                                     
                                    }}
                                />
                             {errors.phone && (<span className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">
             {errors.phone}
        </span>)}

                            </div>
                            <div className="relative">
                            <input
                                className={`text-[10px] sm:text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] px-[10px] py-[8px] sm:px-[12px] sm:py-[10px] md:px-[14px] md:py-[11px] lg:px-[15px] lg:py-[12px]  h-[30px] sm:h-[32px] md:h-[35px] lg:h-[37px] lg:h-[40px] shadow-[2px_2px_4px_0_#0A0A0A33,_-2px_1px_4px_0_#0A0A0A33,0px_-2px_4px_0px_#0A0A0A33]
                                     ${errors.location ?'shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] border-[#DC0114B2] border-[.89px]'
                        : 'shadow-[2px_2px_4px_0_#0A0A0A33,_-2px_1px_4px_0_#0A0A0A33,0px_-2px_4px_0px_#0A0A0A33]'}`}
                                value={newDatas.location}
                                onChange={(e) => {
                                    let value = e.target.value;
                                    setNewDatas({ ...newDatas, location: e.target.value });
                                    if (!value.trim()) {
                                        setErrors((prev) => ({ ...prev, location: "Location is required." }));
                                    } else {
                                        setErrors((prev) => {
                                            const newErrors = { ...prev };
                                            delete newErrors.location;
                                            return newErrors;
                                        });
                                    }
                               
                                }}
                                type="text"
                                placeholder="Where are you located?"
                            />
                            {errors.location && (
                                <span className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{errors.location}</span>
                            )}
                            </div>


                            {/* UPDATED: Added ref={dropdownRef} to this dropdown container */}
                            <div className={`relative rounded-lg text-center ${errors.info_from ? 'shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] border-[#DC0114B2] border-[.89px]'
                        : 'shadow-[2px_2px_4px_0_#0A0A0A33,_-2px_1px_4px_0_#0A0A0A33,0px_-2px_4px_0px_#0A0A0A33]'}`} ref={dropdownRef}>
                                <button
                                    type="button"
                                    className="w-full text-[10px] sm:text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] px-[10px] py-[8px] sm:px-[12px] sm:py-[10px] md:px-[16px] md:py-[14px] lg:px-[18px] lg:py-[16px] border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-left mx-auto flex justify-between items-center  h-[30px] sm:h-[32px] md:h-[35px] lg:h-[37px] lg:h-[40px]"
                                    onClick={toggleDropdown}
                                >
                                    <div className={selectedOption ? " text-black " : "selectFormPlaceholder"}>
                                        {selectedOption || "How Did You Hear About Us?"}
                                    </div>
                                    <img
                                        className="h-[10px] sm:h-[12px] md:h-[14px] lg:h-[16px] xl:h-[18px]"
                                        src="/assets/svg/dropdownImg.svg"
                                        alt="dropdown image"
                                       
                                    />
                                </button>

                                {isOpen && (
                                    <ul className=" w-[90%]  absolute left-[5%]  mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                                        {options.map((option) => (
                                            <li
                                                key={option.value}
                                                className="flex items-center w-100 text-[10px] sm:text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] px-[10px] py-[8px] sm:px-[12px] sm:py-[10px] md:px-[14px] md:py-[11px] lg:px-[15px] lg:py-[12px]  relative   mx-auto hover:bg-[#FF9D00] hover:text-black hover:rounded-lg text-left cursor-pointer dropdownList list-none  h-[30px] sm:h-[32px] md:h-[35px] lg:h-[37px] lg:h-[40px]"
                                                onClick={() => {
                                                    handleOptionClick(option.label);
                                                    setNewDatas({ ...newDatas, info_from: option.label });
                                                    setErrors((prev) => {
                                                        const newErrors = { ...prev };
                                                        delete newErrors.info_from;
                                                        return newErrors;
                                                    });
                                                   

                                                    
                                                }}
                                            >
                                                {option.label}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {errors.info_from && (
        <span className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{errors.info_from}</span>
    )}
                            </div>

                    
                            <div className="relative">
    <textarea
        className={`text-[10px] sm:text-[11px] md:text-[12px] lg:text-[13px] xl:text-[14px] 
                    px-[10px] py-[8px] sm:px-[12px] sm:py-[10px] md:px-[16px] md:py-[14px] 
                    lg:px-[18px] lg:py-[16px] h-[60px] sm:h-[65px] md:h-[70px] lg:h-[75px] xl:h-[80px] 
                    w-full resize-none
                    ${ newDatas.message.length >= 10 || newDatas.message.length === 0 
                        ? 'shadow-[2px_2px_4px_0_#0A0A0A33,_-2px_1px_4px_0_#0A0A0A33,0px_-2px_4px_0px_#0A0A0A33]'
                        : 'shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] border-[#DC0114B2] border-[.89px]'
                    }`}
        value={newDatas.message}
        onChange={(e) => {setNewDatas({ ...newDatas, message: e.target.value });
      
    }}
        placeholder="Message (optional)"
    ></textarea>

    {newDatas.message.length > 0 && newDatas.message.length < 10 && (
        <span className="absolute bottom-2 right-2 text-[8px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">
            At least 10 characters required!
        </span>
    )}
</div>

                            <div className="max-w-[244px] mx-auto">
                           
                                <button
                                    type="submit"
                                    className="bg-gradient-to-r from-[#FFC100] to-[#FF9D00] font-bold text-[12px] sm:text-[13px] md:text-[14px] lg:text-[16px] xl:text-[16px] text-white rounded-lg px-[15px] md:px-[30px] lg:px-[45px] xl:px-[60px]  
          py-[8px] md:py-[9px] lg:py-[10px]    font-semibold mt-[10px]  transition-all duration-300 ease-in-out 
            hover:brightness-110 hover:shadow-md cursor-pointer"
           
                                >
                                    <span>Submit</span>
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className="text-center mx-auto text-[12px] sm:text-[13px] md:text-[15px] lg:text-[16px] xl:text-[18px]">
                        Or email{" "}
                        <a
                            href="mailto:operations@trackpi.in"
                            target="_blank"
                            className="text-[#FF9D00] font-bold text-decoration-none"
                        >
                            operations@trackpi.in
                        </a>{" "}
                        to get in touch with our team.
                    </div>
                    <div className="w-full   mx-auto justify-between lg:gap-[25px] sm:gap-[25px] gap-[10px] flex-row footer_smedia">
                        <div className="flex justify-around  flex-row popupIcons">
                        <Link 
    data-tooltip-id="facebook-tooltip"
    data-tooltip-content="Facebook"
    data-tooltip-place="bottom"
    aria-label="Visit our Facebook page"
    onClick={() => window.open("https://www.facebook.com/profile.php?id=61565947096778", "_blank")}
>
    <img
        className="h-[20px] sm:h-[24px] md:h-[28px] lg:h-[32px] xl:h-[35px] w-[20px] sm:w-[24px] md:w-[28px] lg:w-[32px] xl:w-[35px]"
        src="/assets/svg/fb2.svg"
        alt="Facebook"
    />
</Link>

<Link 
    data-tooltip-id="youtube-tooltip"
    data-tooltip-content="YouTube"
    data-tooltip-place="bottom"
    aria-label="Visit our YouTube page"
    onClick={() => window.open("https://www.youtube.com/@trackpi", "_blank")}
>
    <img
        className="h-[20px] sm:h-[24px] md:h-[28px] lg:h-[32px] xl:h-[35px] w-[20px] sm:w-[24px] md:w-[28px] lg:w-[32px] xl:w-[35px]"
        src="/assets/svg/yout.svg"
        alt="YouTube"
    />
</Link>

<Link 
    data-tooltip-id="instagram-tooltip"
    data-tooltip-content="Instagram"
    data-tooltip-place="bottom"
    aria-label="Visit our Instagram page"
    onClick={() => window.open("https://www.instagram.com/trackpi_official?igsh=YmwyaHpzYXBueWJz", "_blank")}
>
    <img
        className="h-[20px] sm:h-[24px] md:h-[28px] lg:h-[32px] xl:h-[35px] w-[20px] sm:w-[24px] md:w-[28px] lg:w-[32px] xl:w-[35px]"
        src="/assets/svg/insta2.svg"
        alt="Instagram"
    />
</Link>

<Link 
    data-tooltip-id="medium-tooltip"
    data-tooltip-content="Medium"
    data-tooltip-place="bottom"
    aria-label="Visit our Medium page"
    onClick={() => window.open("https://medium.com/@trackpi", "_blank")}
>
    <img
        className="h-[20px] sm:h-[24px] md:h-[28px] lg:h-[32px] xl:h-[35px] w-[20px] sm:w-[24px] md:w-[28px] lg:w-[32px] xl:w-[35px]"
        src="/assets/svg/medium.svg"
        alt="Medium"
    />
</Link>

<Link
    data-tooltip-id="linkedin-tooltip"
    data-tooltip-content="LinkedIn"
    data-tooltip-place="bottom"
    aria-label="Visit our LinkedIn page"
    onClick={() => window.open("https://www.linkedin.com/company/trackpi-private-limited/?viewAsMember=true", "_blank")}
>
    <img
        className="h-[20px] sm:h-[24px] md:h-[28px] lg:h-[32px] xl:h-[35px] w-[20px] sm:w-[24px] md:w-[28px] lg:w-[32px] xl:w-[35px]"
        src="/assets/svg/linkedin2.svg"
        alt="LinkedIn"
    />
</Link>

<Link 
    data-tooltip-id="quora-tooltip"
    data-tooltip-content="Quora"
    data-tooltip-place="bottom"
    aria-label="Visit our Quora page"
    onClick={() => window.open("https://www.quora.com/profile/Trackpi-Private-Limited", "_blank")}
>
    <img
        className="h-[20px] sm:h-[24px] md:h-[28px] lg:h-[32px] xl:h-[35px] w-[20px] sm:w-[24px] md:w-[28px] lg:w-[32px] xl:w-[35px]"
        src="/assets/svg/quora.svg"
        alt="Quora"
    />
</Link>

<Link 
    data-tooltip-id="blogger-tooltip"
    data-tooltip-content="Blogger"
    data-tooltip-place="bottom"
    aria-label="Visit our Blogger page"
    onClick={() => window.open("https://trackpi.blogspot.com/", "_blank")}
>
    <img
        className="h-[20px] sm:h-[24px] md:h-[28px] lg:h-[32px] xl:h-[35px] w-[20px] sm:w-[24px] md:w-[28px] lg:w-[32px] xl:w-[35px]"
        src="/assets/svg/blogger2.svg"
        alt="Blogger"
    />
</Link>
                        </div>
                    </div>
                </div>
            </Modal>
            {isModalOpen ? <ConnectUsPopup onClose={() => setIsModalOpen(false)} /> : null}
            <Tooltip id="facebook-tooltip" />
            <Tooltip id="youtube-tooltip" />
            <Tooltip id="instagram-tooltip" />
            <Tooltip id="medium-tooltip" />
            <Tooltip id="linkedin-tooltip" />
            <Tooltip id="quora-tooltip" />
            <Tooltip id="blogger-tooltip" />
        </div>
    );
}

export default PopUp;