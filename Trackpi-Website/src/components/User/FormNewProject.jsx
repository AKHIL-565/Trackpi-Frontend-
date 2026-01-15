import { useState, useEffect } from "react";
import Form from "react-bootstrap/Form";
import { GoUpload } from "react-icons/go";
import { Link } from "react-router-dom";
import BaseURL from "../../Api Services/baseURL";
import "react-phone-input-2/lib/style.css";
import "../../CSS/User/FormProjectStyles.css";
import PhoneInput from "react-phone-input-2";
import ConnectUsPopup from "./ConnectUsPopup";
import { useNavigate } from "react-router-dom";
import { isValidNumber } from "libphonenumber-js";


const FormNewProject = () => {
    const initialFormData = {
        fullName: "",
        contactNumber: "",
        emailAddress: "",
        userType: "",
        qualification: "",
        customQualification: "",
        institute_company: "",
        projectName: "",
        problemSolved: "",
        beneficiaries: "",
        successReason: "",
        summary: "",
        skills: "",
        agreeTerms: "",
    };

    const initialValidationState = {
        fullName: { isValid: true, message: "" },
        contactNumber: { isValid: true, message: "" },
        emailAddress: { isValid: true, message: "" },
        userType: { isValid: true, message: "" },
        qualification: { isValid: true, message: "" },
        customQualification: { isValid: true, message: "" },
        institute_company: { isValid: true, message: "" },
        projectName: { isValid: true, message: "" },
        problemSolved: { isValid: true, message: "" },
        beneficiaries: { isValid: true, message: "" },
        successReason: { isValid: true, message: "" },
        summary: { isValid: true, message: "" },
        agreeTerms: { isValid: true, message: "" },
    };

    const navigate = useNavigate();
    const storedData = sessionStorage.getItem("formData");
    const [formData, setFormData] = useState(storedData ? JSON.parse(storedData) : initialFormData);
    const [validationState, setValidationState] = useState(initialValidationState);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState("");
    const [loading, setLoading] = useState(false);
    const [countryCode, setCountryCode] = useState("IN");
    const [phone, setPhone] = useState("");
    const [fileError, setFileError] = useState(""); // Track file validation error


    // Save form data to sessionStorage whenever it changes
    useEffect(() => {
        sessionStorage.setItem("formData", JSON.stringify(formData));
    }, [formData]);

    useEffect(() => {
        const phoneinput = document.querySelector(".formInput .react-tel-input input");

        if (phoneinput) {
            phoneinput.style.boxShadow = "none";
            phoneinput.style.border = "solid .89px #0A0A0ACC";

            if (phone && !isValidNumber(`+${phone}`, countryCode)) {
                phoneinput.style.boxShadow =
                    "2px 2px 4px 0px rgba(220, 1, 20, 0.2), -2px 1px 4px 0px rgba(220, 1, 20, 0.2), 0px -2px 4px 0px rgba(220, 1, 20, 0.2)";
                phoneinput.style.border = ".89px #DC0114B2 solid";
            }
        }
    }, [phone, countryCode]);

    // Handle input change
    const handleChange = (e) => {
        const { id, type, checked, value: rawValue } = e.target;
        let value = rawValue;
    
        if (id === "emailAddress") {
            value = value.replace(/\s/g, ""); // Remove spaces
    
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
        }
    
        setFormData((prevData) => ({
            ...prevData,
            [id]: type === "checkbox" ? checked : value,
        }));
        validateField(id, value);
          // If "Other" is selected, validate customQualification
    if (id === "qualification" && value === "Other") {
        validateField("customQualification", formData.customQualification || "");
    }
    };

    // Handle radio button selection
    const handleRadioChange = (e) => {
        setFormData({
            ...formData,
            userType: e.target.value,
        });
        validateField("userType", e.target.value);
    };

    // Handle file selection
    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];
    
        if (selectedFile) {
            const fileExtension = selectedFile.name.split(".").pop().toLowerCase();
    
            // 1. Block image files directly
            const disallowedImageExtensions = ["jpg", "jpeg", "png", "img", "gif", "bmp", "webp"];
            if (disallowedImageExtensions.includes(fileExtension)) {
                setFileError("Image files (JPG, JPEG, PNG, etc.) are not allowed.");
                setFile(null);
                setFileName("");
                event.target.value = "";
                return;
            }
    
            // 2. Allow only specific document formats
            const allowedExtensions = ["pdf", "doc", "docx", "txt"];
            if (!allowedExtensions.includes(fileExtension)) {
                setFileError("Invalid file type! Only PDF, DOC, DOCX, and TXT are allowed.");
                setFile(null);
                setFileName("");
                event.target.value = "";
                return;
            }
    
            // ✅ If valid
            setFile(selectedFile);
            setFileName(selectedFile.name);
            setFileError("");
        }
    };
    

    // Handle file removal
    const handleRemoveFile = () => {
        setFile(null);
        setFileName("");
        document.getElementById("fileInput").value = ""; // Reset file input
    };

    const handlePhoneChange = (value, country) => {
        // If the value is empty, show error
        if (!value) {
            setFormData({ ...formData, contactNumber: "" });
            setValidationState((prevState) => ({
                ...prevState,
                contactNumber: { isValid: false, message: "Phone number is required" },
            }));
            return;
        }
    
        // Format phone number correctly: +<country dialCode> <phone number>
        const formattedPhone = `+${country.dialCode} ${value.replace(country.dialCode, "").trim()}`;
        setFormData({ ...formData, contactNumber: formattedPhone });
    
        setCountryCode(country.countryCode.toUpperCase());
        setPhone(value);
    
        // Call validation after formatting phone number
        validateField("contactNumber", value, country.dialCode);
    };
    
    // Validate a specific field
    
    const validateField = (fieldId, value, dialCode = "") => {
        let isValid = true;
        let message = "";
    
        switch (fieldId) {
            case "fullName":
                if (!value.trim()) {
                    isValid = false;
                    message = "Full Name is required";
                } else if (!/^[A-Za-z\s]+$/.test(value)) {
                    isValid = false;
                    message = "Full Name can only contain alphabets";
                }
                break;
            case "contactNumber":
                if (!value) {
                    isValid = false;
                    message = "Phone number is required";
                    break;
                }
                
    
                const phoneWithoutCountryCode = value.startsWith(dialCode) ? value.slice(dialCode.length) : value;
    
                if (dialCode === "91") {  // Validate Indian numbers
                    if (phoneWithoutCountryCode.length !== 10) {
                        isValid = false;
                        message = "Indian numbers must be exactly 10 digits long";
                    } else {
                        const firstDigit = phoneWithoutCountryCode.charAt(0);
                        if (!["9", "8", "7", "6"].includes(firstDigit)) {
                            isValid = false;
                            message = "Indian numbers must start with 9, 8, 7, or 6";
                        }
                    }
                }
    
                if (!isValid && message === "") {
                    message = "Invalid phone number";
                }
                break;
                case "emailAddress":
                    if (!value) {
                        isValid = false;
                        message = "Email is required.";
                    } else if (!/^[^\s@]+@[^\s@]+\.(com|net|org|in|[a-zA-Z]{3})$/.test(value)) {
                        isValid = false;
                        message = "Invalid email format!";
                    }
                    break;
                    case "qualification":
            if (!value) {
                isValid = false;
                message = "Qualification is required";
            }
            break;
        case "customQualification":
            if (formData.qualification === "Other" && !value.trim()) {
                isValid = false;
                message = "Please enter your qualification";
            }
            break;
            case "institute_company":
            if (!value.trim()) {
                isValid = false;
                message = "Institute/Company Name is required";
            }
            break;
        case "projectName":
            if (!value.trim()) {
                isValid = false;
                message = "Project/Idea Name is required";
            }
            break;
        case "problemSolved":
            if (!value.trim()) {
                isValid = false;
                message = "This field is required";
            }
            break;
        case "beneficiaries":
            if (!value.trim()) {
                isValid = false;
                message = "This field is required";
            }
            break;
        case "successReason":
            if (!value.trim()) {
                isValid = false;
                message = "This field is required";
            }
            break;
        case "summary":
            if (!value.trim()) {
                isValid = false;
                message = "Summary is required";
            }
            break;
            default:
                break;
        }
    
        setValidationState((prevState) => ({
            ...prevState,
            [fieldId]: { isValid, message },
        }));
    };
    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Validate all fields before submission
        let isFormValid = true;
        const newValidationState = { ...validationState };
        Object.keys(formData).forEach((key) => {
            validateField(key, formData[key]);
            if (!newValidationState[key].isValid) {
                isFormValid = false;
            }
        });
        if (formData.qualification === "Other") {
            validateField("customQualification", formData.customQualification || "");
            if (!newValidationState.customQualification?.isValid) {
                isFormValid = false;
            }
        }
        setValidationState(newValidationState); 
        if (!isFormValid) {
            setLoading(false);
            return;
        }

        const formDataToSend = new FormData();
        Object.keys(formData).forEach((key) => {
            formDataToSend.append(key, formData[key]);
        });

        if (file) {
            formDataToSend.append("projectFile", file);
        }

        try {
            const response = await BaseURL.post("api/projects/submit", formDataToSend, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setFormData({
                ...initialFormData,
                agreeTerms: false, // Reset checkbox field
            });

            setFile(null);
            setFileName("");
            sessionStorage.removeItem("formData"); // Clear stored data after submission

            setIsModalOpen(true);
        } catch (error) {
            console.error("Error response:", error);

            // Check if there is a response from the server
            if (error.response) {
                const errorMessage = error.response.data.error || "Something went wrong";
                console.error(errorMessage); // Log the error message
            } else {
                console.error("Server is down");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="bg-white md:px-12 lg:px-0 py-3 ">
                <Form
                    onSubmit={handleSubmit}
                    className="flex flex-col  max-w-[712px] mx-auto sm:max-w-lg md:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-4xl mx-auto text-sm sm:text-lg md:text-lg xl:text-lg xl-leading-7 2xl:leading-10 2xl:text-2xl"
                >
                    {/* Full Name Input */}
                    <div className="formInput relative">
                        <Form.Control
                            onFocus={(e) => {
                                e.target.classList.add("focus");
                            }}
                            onBlur={(e) => {
                                e.target.classList.remove("focus");
                            }}
                            type="text"
                            id="fullName"
                            placeholder="Full Name"
                            className={`form-control place ${
                                validationState.fullName.isValid
                                    ? "!border-[0.89px] !border-[#0A0A0ACC]"
                                    : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                            }`}
                            value={formData.fullName}
                            onChange={handleChange}
                        />
                        {!validationState.fullName.isValid && (
                            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.fullName.message}</div>
                        )}
                    </div>

                    {/* Contact Number Input */}
                    <div className="formInput relative">
    <PhoneInput
        value={formData.contactNumber}
        country={"in"}
        enableSearch={true}
        onChange={(value, country) => handlePhoneChange(value, country)}
        inputClass="w-100 "
        onFocus={(e) => {
            e.target.classList.add("focus");
        }}
        onBlur={(e) => {
            e.target.classList.remove("focus");
        }}
    />
    {!validationState.contactNumber.isValid && (
        <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600 px-1 pointer-events-none">
            {validationState.contactNumber.message}
        </div>
    )}
</div>


                    {/* Email Address Input */}
                    <div className="formInput relative">
                        <Form.Control
                            type="email"
                            id="emailAddress"
                            placeholder="Email Address"
                            value={formData.emailAddress}
                            onChange={handleChange}
                            className={`form-control place ${
                                validationState.emailAddress.isValid
                                    ? "!border-[#0A0A0ACC] !border-[.89px]"
                                    : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                            }`}
                            onFocus={(e) => {
                                e.target.classList.add("focus");
                            }}
                            onBlur={(e) => {
                                e.target.classList.remove("focus");
                            }}
                        />
                        {!validationState.emailAddress.isValid && (
                            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.emailAddress.message}</div>
                        )}
                    </div>

                    {/* User Type Radio Buttons */}
                    <div className="radioMob mb-2.5">
                        <div className="user-type-container">
                            {["Student", "Fresher", "Working"].map((option) => (
                                <label key={option} className="user-type-label">
                                    <input
                                        type="radio"
                                        name="userType"
                                        value={option}
                                        checked={formData.userType === option}
                                        onChange={handleRadioChange}
                                        className="user-type-radio"
                                    />
                                    <span className="user-type-text md:text-[15px]">{option}</span>
                                </label>
                            ))}
                        </div>
                        {!validationState.userType.isValid && (
                            <div className="text-red-500 text-sm mt-1">{validationState.userType.message}</div>
                        )}
                    </div>

                    {/* Qualification Dropdown */}
                    <div className="formInput relative">
                        <Form.Select
                            id="qualification"
                            className={`form-control place ${
                                validationState.qualification.isValid
                                    ? "!border-[0.89px] !border-[#0A0A0ACC]"
                                    : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                            }`}
                            onFocus={(e) => {
                                e.target.classList.add("focus");
                            }}
                            onBlur={(e) => {
                                e.target.classList.remove("focus");
                            }}
                            value={formData.qualification}
                            onChange={handleChange}
                        >
                            <option value="" disabled>
                                Qualification{" "}
                            </option>
                            <option value="MCA">MCA</option>
                            <option value="MBA">MBA</option>
                            <option value="Bcom">Bcom</option>
                            <option value="Btech">BTech</option>
                            <option value="Other">Other</option>
                        </Form.Select>
                            {/* Show input field if "Other" is selected */}
    {formData.qualification === "Other" && (
        <>
        <input
            type="text"
            id="customQualification"
         
            className={`form-control   mt-2 relative ${
                validationState.customQualification?.isValid
                    ? "!border-[0.89px] !border-[#0A0A0ACC]"
                    : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
            }`}
            placeholder="Enter your qualification"
            value={formData.customQualification || ""}
            onChange={(e) => setFormData({ ...formData, customQualification: e.target.value })}
        />
        {!validationState.customQualification?.isValid && (
            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.customQualification.message}</div>
        )}
      </>
    )}
                        {!validationState.qualification.isValid && (
                            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.qualification.message}</div>
                        )}
                    </div>

                    {/* Institute/Company Name Input */}
                    <div className="formInput relative">
                        <Form.Control
                            id="institute_company"
                            placeholder="Institute/Company Name"
                            className={`form-control place ${
                                validationState.institute_company.isValid
                                    ? "!border-[0.89px] !border-[#0A0A0ACC]"
                                    : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                            }`}
                            onFocus={(e) => {
                                e.target.classList.add("focus");
                            }}
                            onBlur={(e) => {
                                e.target.classList.remove("focus");
                            }}
                            value={formData.institute_company}
                            onChange={handleChange}
                        ></Form.Control>
                        {!validationState.institute_company.isValid && (
                            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.institute_company.message}</div>
                        )}
                    </div>

                    {/* Project/Idea Name Input */}
                    <div className="formInput relative">
                        <Form.Control
                             className={`form-control place ${
                                validationState.projectName.isValid
                                    ? "!border-[0.89px] !border-[#0A0A0ACC]"
                                    : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                            }`}
                            onFocus={(e) => {
                                e.target.classList.add("focus");
                            }}
                            onBlur={(e) => {
                                e.target.classList.remove("focus");
                            }}
                            type="text"
                            id="projectName"
                            placeholder="Project/Idea Name"
                            value={formData.projectName}
                            onChange={handleChange}
                        />
                        {!validationState.projectName.isValid && (
                            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.projectName.message}</div>
                        )}
                    </div>

                    {/* Problem Solved Input */}
                    <div className=" formInput relative">
                        <Form.Control
                            className={`form-control place ${
                                validationState.problemSolved.isValid
                                    ? "!border-[0.89px] !border-[#0A0A0ACC]"
                                    : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                            }`}
                            onFocus={(e) => {
                                e.target.classList.add("focus");
                            }}
                            onBlur={(e) => {
                                e.target.classList.remove("focus");
                            }}
                            type="text"
                            id="problemSolved"
                            value={formData.problemSolved}
                            onChange={handleChange}
                            placeholder="What problem does your Idea Solve?"
                        />
                        {!validationState.problemSolved.isValid && (
                            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.problemSolved.message}</div>
                        )}
                    </div>

                    {/* Beneficiaries Input */}
                    <div className=" formInput relative">
                        <Form.Control
                           className={`form-control place ${
                            validationState.beneficiaries.isValid
                                ? "!border-[0.89px] !border-[#0A0A0ACC]"
                                : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                        }`}
                            onFocus={(e) => {
                                e.target.classList.add("focus");
                            }}
                            onBlur={(e) => {
                                e.target.classList.remove("focus");
                            }}
                            type="text"
                            id="beneficiaries"
                            value={formData.beneficiaries}
                            onChange={handleChange}
                            placeholder="Who would benefit from this idea?"
                        />
                        {!validationState.beneficiaries.isValid && (
                            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.beneficiaries.message}</div>
                        )}
                    </div>

                    {/* Success Reason Input */}
                    <div className=" formInput relative">
                        <Form.Control
                            className={`form-control place ${
                                validationState.successReason.isValid
                                    ? "!border-[0.89px] !border-[#0A0A0ACC]"
                                    : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                            }`}
                            onFocus={(e) => {
                                e.target.classList.add("focus");
                            }}
                            onBlur={(e) => {
                                e.target.classList.remove("focus");
                            }}
                            type="text"
                            id="successReason"
                            value={formData.successReason}
                            onChange={handleChange}
                            placeholder="Why do you think this idea will succeed?"
                        />
                        {!validationState.successReason.isValid && (
                            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.successReason.message}</div>
                        )}
                    </div>

                    {/* Summary Textarea */}
                    <div className=" formInput relative">
                        <Form.Control
                            className={`form-control place ${
                                validationState.summary.isValid
                                    ? "!border-[0.89px] !border-[#0A0A0ACC]"
                                    : "!shadow-[2px_2px_4px_0px_rgba(220,1,20,0.2),-2px_1px_4px_0px_rgba(220,1,20,0.2),0px_-2px_4px_0px_rgba(220,1,20,0.2)] !border-[#DC0114B2] !border-[.89px]"
                            }`}
                            style={{ height: "150px" }}
                            onFocus={(e) => {
                                e.target.classList.add("focus");
                            }}
                            onBlur={(e) => {
                                e.target.classList.remove("focus");
                            }}
                            as="textarea"
                            id="summary"
                            value={formData.summary}
                            onChange={handleChange}
                            placeholder="Summarize your project Ideas"
                        />
                        {!validationState.summary.isValid && (
                            <div className="absolute bottom-0.5 right-2 text-[7px] md:text-[10px] lg:text-[11px] sm:text-[7px] text-red-600  px-1 pointer-events-none">{validationState.summary.message}</div>
                        )}
                    </div>

                    {/* File Upload Section */}
                    
                    <div className="flex flex-col items-center mediaUploadDiv">
        <input
        type="file"
        id="fileInput"
        className="hidden"
        onChange={handleFileChange}
        accept=".pdf,.doc,.docx,.txt" // Specify allowed formats
    />
    <label
        htmlFor="fileInput"
        className="flex flex-col items-center justify-center text-[#FF9D00] rounded-lg px-3 py-3 cursor-pointer xl:text-lg custom-file-label text-center"
        style={{ border: "1px solid #FF9D00" }}
    >
        {fileName ? (
            <div className="flex items-center gap-2">
                <span>{fileName}</span>
                <button onClick={handleRemoveFile} className="text-red-500 hover:text-red-700 text-xl">
                    ✕
                </button>
            </div>
        ) : (
            <>
                <p className="mb-1 font-semibold text-[14px]">Upload Supporting Documents or Files</p>
                
                  <GoUpload className="inline-block mx-1.5 text-lg" />
                  <p className="text-[10px] text-gray-500">Accepted formats: PDF & DOC only</p>

              

            </>
             
        )}
    </label>

    {/* Display error message if file format is invalid */}
    {fileError && <p className="text-red-500 text-sm mt-2">{fileError}</p>}
</div>


                    {/* Terms & Conditions Checkbox */}
                    <div className="flex justify-center items-center mt-3">
                        <input
                            type="checkbox"
                            id="agreeTerms"
                            checked={formData.agreeTerms || false}
                            onChange={handleChange}
                            className="form-checkbox border-gray-300"
                        />
                        <label htmlFor="agreeTerms" className="text-sm mx-2">
                            <span className="text-[#0A0A0A]">Agreement to</span>
                            <Link
                                to="/termsconditions-submit-new-project"
                                className="text-[#FF9D00] font-bold items-center text-[14px] mx-2 cursor-pointer underline decoration-yellow-400 decoration-2 underline-offset-4"
                            >
                                Terms & Conditions
                            </Link>
                        </label>
                        {!validationState.agreeTerms.isValid && (
                            <div className="text-red-500 text-sm mt-1">{validationState.agreeTerms.message}</div>
                        )}
                    </div>

                    
                    <div className="text-center">
                        <button
                            type="submit"
                            className="mt-4 transform hover:scale-105 hover:bg-blue-700 bg-gradient-to-r from-[#FFC100] to-[#FF9D00] px-16 py-2 rounded-md font-700 text-white"
                        >
                            Submit
                        </button>
                    </div>
                </Form>
            </div>
            {isModalOpen ? (
                <ConnectUsPopup
                    project={true}
                    onClose={() => {
                        setIsModalOpen(false);
                        navigate("/");
                    }}
                />
            ) : null}
        </>
    );
};

export default FormNewProject;