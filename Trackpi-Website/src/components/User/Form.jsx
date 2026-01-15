import Form from "react-bootstrap/Form";
import "../../CSS/connect.css";
import { useEffect, useState } from "react";
import baseURL from "../../Api Services/baseURL";

import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import ConnectUsPopup from "./ConnectUsPopup";
import { useNavigate } from "react-router-dom";
import { isValidNumber } from "libphonenumber-js";

function Details() {
    const [newDatas, setNewDatas] = useState({
        fullName: "",
        phone: "",
        email: "",
        location: "",
        info_from: "",
        message: "",
    });
    const navigate = useNavigate();
    const [formError, setFormError] = useState(""); 
    const [countryCode, setCountryCode] = useState("IN");
     const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [phone, setPhone] = useState("");
    const [selectClass, setSelectClass] = useState("selectConnect");

    const handleSelectChange = (value) => {
        if (
            value === "Social Media" ||
            value === "Search Engine" ||
            value === "Friend or Family" ||
            value === "Advertisement" ||
            value === "Other"
        ) {
            setSelectClass("selectConnectFont");
        } else {
            setSelectClass("selectConnect");
        }
    };

    useEffect(() => {
        const phoneInput = document.querySelector(".connectPhoneInputs .react-tel-input input");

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
    // Apply validation only for Indian numbers
    if (country.countryCode.toUpperCase() === "IN") {
        const isValidIndianNumber = /^(6|7|8|9)\d{9}$/.test(rawPhone);

        if (!isValidIndianNumber) {
            setErrors((prev) => ({
                ...prev,
                phone: "Indian number must start with 6, 7, 8, or 9 and be 10 digits long",
            }));
        } else {
            setErrors((prev) => ({ ...prev, phone: "" }));
        }
    } else {
        setErrors((prev) => ({ ...prev, phone: "" })); // No restriction for other countries
    }
    };

     const validateForm = () => {
            let newErrors = {};
            
            if (!newDatas.fullName.trim()) {
                newErrors.fullName = "Name is required.";
            } else if (newDatas.fullName.length < 3) {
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
        if (!validateForm()) 
            return;
       
        
       
        try {
          

            const response = await baseURL.post("/contactForm/formSubmit", newDatas, {
                headers: {
                    "Content-Type": "application/json",
                },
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
                setSelectClass("selectConnect");
                localStorage.setItem("connectusFilled", true);
            }
        }  catch (error) {
            console.error("Error adding news:", error);
    
            let errorMessage = "An error occurred. Please try again.";
    
            if (error.name === "ValidationError") {
                const errorMessages = Object.values(error.errors).map((err) => err.message);
                errorMessage = `Validation Error: ${errorMessages.join(", ")}`;
            } else if (error.response) {
                errorMessage = error.response.data?.error || "Server responded with an error.";
            } else if (error.request) {
                errorMessage = "No response received from the server.";
            } else {
                errorMessage = `Error: ${error.message}`;
            }
    
            setFormError(errorMessage); // Set the error message in state
        }
    };
  
    return (
        <div className=" w-full mx-auto px-0 lg:py-[50px] md:py-[30px] sm:py-[20px] xl:py-[60px] py-[15px] sm:px-4">
            <Form
                onSubmit={addNewForm}
                className="flex flex-col  max-w-[712px] mx-auto sm:max-w-lg md:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-4xl mx-auto text-sm sm:text-lg md:text-lg xl:text-lg xl-leading-7 2xl:leading-10 2xl:text-2xl connectusForm"
            >
              {formError && (
    <div className="flex items-center gap-2 text-red-600 text-sm mb-3">
        <span className="w-[90px] text-right font-semibold"></span> 
        <span className="flex-1">{formError}</span>
    </div>
)}
               <div className="mb-[10px] sm:mb-[14px] lg:mb-[17.8px] relative flex justify-center items-center">
    <div className="relative w-full max-w-[712px]">
        <Form.Control
            style={{
                outline: "rgb(187, 190, 192)",
                width: "100%",
            }}
            onFocus={(e) => {
                e.target.style.borderColor = "black";
                e.target.style.boxShadow = "0 0 1px black";
            }}
            onBlur={(e) => {
                e.target.style.borderColor = "#0A0A0ACC";
                e.target.style.boxShadow = "none";
            }}
            type="text"
            id="fullname"
            placeholder="Full Name"
            className={`bg-white mobdiv pr-10 ${
                errors.fullName
                    ? "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                    :  "!border-[#0A0A0ACC] !border-[.89px]"
            }`}
            value={newDatas.fullName}
            onChange={(e) =>{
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
        />
        
        {errors.fullName && (
            <span className="absolute bottom-1 right-3 text-[8px] md:text-[10px] lg:text-[12px] sm:text-[8px] text-red-600  px-1">
              {errors.fullName}
            </span>
        )}
    </div>
</div>



        <div className=" flex justify-center connectPhoneInputs items-center relative ">
                    <PhoneInput
                        value={newDatas.phone}
                        country={"in"}
                        containerClass="phone-input-container"
                        enableSearch={true}
                        onChange={(value, country) => {
                            handlePhoneChange(value, country);
                            
                        }}
                    />
                     {errors.phone && (<span className="absolute bottom-1 right-3 text-[8px] md:text-[10px] lg:text-[12px] sm:text-[8px] text-red-600  px-1 ">
             {errors.phone}
        </span>)}
                </div>

                <div className=" flex justify-center my-[10px] sm:my-[14px] lg:my-[17.8px]  items-center ">
                <div className="relative w-full max-w-[712px]">
                    <Form.Control
                        style={{
                            outline: "rgb(187, 190, 192)",
                            width: "100%",
                            maxWidth: "712px",
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = "black";
                            e.target.style.boxShadow = "0 0 1px black";
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = "#0A0A0ACC";
                            e.target.style.boxShadow = "none";
                            setTouched((prev) => ({ ...prev, email: true })); 
                        }}
                        type="text"
                        id="email"
                        placeholder="Email-ID"
                        className={`bg-white  mobdiv pr-10  ${
                            errors.email
                                ?"!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                                :  "!border-[#0A0A0ACC] !border-[.89px]"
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
                        
                    />
                     {errors.email && (
        <span className="absolute bottom-1 right-3 text-[8px] md:text-[10px] lg:text-[12px] sm:text-[8px] text-red-600  px-1">
             {errors.email}
        </span>
    )}
    </div>
                </div>

                <div className="mb-[10px] sm:mb-[14px] lg:mb-[17.8px]  flex justify-center items-center">
                <div className="relative w-full max-w-[712px]">
                    <Form.Control
                        style={{
                            outline: "rgb(187, 190, 192)",
                            border: "0.89px solid  #0A0A0ACC",
                            width: "100%",
                            maxWidth: "712px",
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = "black";
                            e.target.style.boxShadow = "0 0 1px black";
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = "#0A0A0ACC";
                            e.target.style.boxShadow = "none";
                        }}
                        type="text"
                        id="location"
                        placeholder="Where Are You Located?"
                        className={`bg-white  mobdiv pr-10  ${
                            errors.location
                                ?"!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                                :  "!border-[#0A0A0ACC] !border-[.89px]"
                        }`}
                        value={newDatas.location}
                        onChange={(e) => {
                            let value = e.target.value;
                            setNewDatas({ ...newDatas, location: e.target.value })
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
                    />
                      {errors.location && (
                                <span className="absolute bottom-1 right-3  text-[8px] md:text-[10px] lg:text-[12px] sm:text-[8px] text-red-600  px-1">
                                    {errors.location}</span>
                            )}
                </div>
                </div>

                <div className="mb-[10px] sm:mb-[14px] lg:mb-[17.8px]  flex justify-center items-center">
                <div className={`relative w-full max-w-[712px] ${
            errors.info_from
                ? "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                : "!border-[#0A0A0ACC] !border-[.89px]"
        }`}
        style={{
            borderRadius: "0.35rem", 
        }}
>
                    <Form.Select
                        id="howDidYouHear"
                        value={newDatas.info_from}
                        onChange={(e) => {
                            const value = e.target.value;

                            setNewDatas({ ...newDatas, info_from: value });
                            handleSelectChange(value);

                            setErrors((prev) => {
                                const newErrors = { ...prev };
                                delete newErrors.info_from;
                                return newErrors;
                            });
                            handleInputChange({ target: { name: "info_from", value } });

                        }}
                        className={`bg-white   place  ${selectClass}`}
                        style={{
                            borderRadius: "0.35rem",
                            outline: "rgb(187, 190, 192)",
                            
                            width: "100%",
                            maxWidth: "712px",
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = "black";
                            e.target.style.boxShadow = "0 0 1px black";
                        }}
                        onBlur={(e) => {
                            console.log("Dropdown blur");
                            e.target.style.borderColor = "#0A0A0ACC";
                            e.target.style.boxShadow = "none";
                        }}
                    >
                        <option value="" disabled hidden>
                            How Did You Hear About Us?
                        </option>
                        <option className="text-[10px] sm:text-[15px] lg:text-[20px] " value="Social Media">
                            Social Media
                        </option>
                        <option className="text-[10px] sm:text-[15px] lg:text-[20px] " value="Search Engine">
                            Search Engine
                        </option>
                        <option className="text-[10px] sm:text-[15px] lg:text-[20px] " value="Friend or Family">
                            Friend or Family
                        </option>
                        <option className="text-[10px] sm:text-[15px] lg:text-[20px] " value="Advertisement">
                            Advertisement
                        </option>
                        <option className="text-[10px] sm:text-[15px] lg:text-[20px] " value="Other">
                            Other
                        </option>
                    </Form.Select>
                    {errors.info_from && (
        <span className="absolute bottom-0.5 right-3  text-[8px] md:text-[10px] lg:text-[12px] sm:text-[8px] text-red-600  px-1">{errors.info_from}</span>
    )}

                </div>
                </div>

                <div className="mb-[10px] sm:mb-[14px] lg:mb-[17.8px] flex justify-center items-center ">
                    <Form.Control
                        style={{
                            outline: "rgb(187, 190, 192)",
                            width: "100%",
                            maxWidth: "712px",
                            minHeight: "150px",
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = "black";
                            e.target.style.boxShadow = "0 0 1px black";
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = "#0A0A0ACC";
                            e.target.style.boxShadow = "none";
                        }}
                        as="textarea"
                        id="message"
                        placeholder="Message (optional)"
                        value={newDatas.message}
                        onChange={(e) =>{ setNewDatas({ ...newDatas, message: e.target.value });
                        
                    }}
                        className={`bg-white !py-[8px]   mobdiv  ${
                            newDatas.message.length >= 10 || newDatas.message.length === 0
                                ? "!border-[#0A0A0ACC] !border-[.89px]"
                                : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                        }`}
                    />
                              
                </div>
                

                <div className="text-center">
                    <button
                        type="submit"
                        className="mt-3 text-white transform hover:scale-105 hover:bg-blue-700 bg-gradient-to-r from-[#FF9D00] via-[#FFC100] to-[#FF9D00] px-8 py-2 rounded-md md:font-semibold md:text-black transition-all duration-300 ease-in-out
                   hover:brightness-110 hover:shadow-md  cursor-pointer"
                         
                         
                    >
                        Submit
                    </button>
                </div>

                <div className="pt-3">
                    <div className="team text-center text-sm  md:text-xl xl:text-lg xl-leading-7 2xl:leading-10 2xl:text-xl">
                        Or email{" "}
                        <a
                            href="mailto:operations@trackpi.in"
                            className="connect-text-Color"
                            style={{ textDecoration: "none" }}
                        >
                            operations@trackpi.in
                        </a>{" "}
                        to get in touch with our team.
                    </div>
                </div>
            </Form>
            {isModalOpen ? (
                <ConnectUsPopup
                    onClose={() => {
                        setIsModalOpen(false);
                        navigate("/");
                    }}
                />
            ) : null}
        </div>
    );
}

export default Details;
