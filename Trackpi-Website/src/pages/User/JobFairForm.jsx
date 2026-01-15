import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css"; // Import the styles
import HeaderJobfair from "../../components/JobFair/Header";

const JobFairForm = () => {
  const nav = useNavigate();

  // Retrieve companyId from localStorage
  const companyId = localStorage.getItem("companyId");
  const userId = localStorage.getItem("userId");

  // State to store form data
  const [formData, setFormData] = useState({
    fullName: "",
    designation: "",
    email: "",
    phone: "",
    alternateContact: "",
    company: companyId || "",
    user: userId || "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle phone input change
  const handlePhoneChange = (value, country) => {
    setFormData({ ...formData, phone: value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    // Validation check
    // Validation check
let newErrors = {};
const officialEmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const personalEmailDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "aol.com"];

if (!formData.fullName) newErrors.fullName = "Full Name is required!";
if (!formData.designation) newErrors.designation = "Designation is required!";
if (!formData.email) {
  newErrors.email = "Email is required!";
} else {
  const emailDomain = formData.email.split("@")[1];
  if (!officialEmailRegex.test(formData.email) || personalEmailDomains.includes(emailDomain)) {
    newErrors.email = "Only official company emails are allowed!";
  }
}
if (!formData.phone) newErrors.phone = "Phone number is required!";

setErrors(newErrors);

if (Object.keys(newErrors).length > 0) {
  setLoading(false);
  return;
}


    try {
      const response = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/jobfair/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, companyId, userId  }), 
    });

      const data = await response.json();
      if (response.ok) {
        console.log("Submission Details:", data);
        setMessage("Job Fair entry added successfully!");
        nav("/job-fair/voucher");
      } else {
        setMessage(data.message || "Something went wrong!");
      }
    } catch (error) {
      setMessage("Server error! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen w-full flex flex-col items-center justify-start overflow-x-hidden overflow-y-auto  sm:p-10 bg-cover bg-top bg-no-repeat"
      style={{ backgroundImage: "url('/assets/images/JobfairBg.png')" }}>

   

      <HeaderJobfair />

      {/* Written Content */}
      <div className="w-full max-w-3xl px-4 sm:px-6 text-center mx-auto mb-6 sm:mb-8">
        
        
      </div>

      {/* Form Container */}
      <div className="w-full sm:w-11/12 md:w-5/6 lg:w-4/5 xl:w-3/4 max-w-7xl px-12 sm:px-20 md:px-24 py-8 sm:py-12 md:py-16 bg-gray-700 bg-opacity-20 rounded-2xl shadow-lg relative">
  <h2 className="text-xl sm:text-3xl font-bold text-center text-gray-800 mb-6 sm:mb-8">
    Contact Person & Company Information
  </h2>

  {message && <p className="text-center text-green-600 text-lg">{message}</p>}

  <form className="space-y-6" onSubmit={handleSubmit}>
    {/* Full Name */}
    <div>
      <label className="block text-black-700 font-semibold text-lg sm:text-xl">Full Name *</label>
      <input
        type="text"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        className={`w-full px-4 py-3 sm:py-4 mt-2 border text-lg sm:text-xl rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 
          ${errors.fullName ? "border-red-500" : ""}`}
        placeholder="Enter your full name"
      />
      {errors.fullName && <p className="text-red-500 text-base">{errors.fullName}</p>}
    </div>

    {/* Designation */}
    <div>
      <label className="block text-black-700 font-semibold text-lg sm:text-xl">Designation *</label>
      <select
        name="designation"
        value={formData.designation}
        onChange={handleChange}
        className={`w-full px-4 py-3 sm:py-4 mt-2 border text-lg sm:text-xl rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 
          ${errors.designation ? "border-red-500" : ""}`}
      >
        <option disabled value="">Select Designation</option>
        <option>HR Manager</option>
        <option>CEO</option>
        <option>CMO</option>
        <option>CTO</option>
        <option>CLO</option>
        <option>CFO</option>
        <option>CPO</option>
        <option>COO</option>
        <option>CHRO</option>
      </select>
      {errors.designation && <p className="text-red-500 text-base">{errors.designation}</p>}
    </div>

    {/* Email Address */}
    <div>
      <label className="block text-black-700 font-semibold text-lg sm:text-xl">Email Address *</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className={`w-full px-4 py-3 sm:py-4 mt-2 border text-lg sm:text-xl rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 
          ${errors.email ? "border-red-500" : ""}`}
        placeholder="Enter your email address"
      />
      {errors.email && <p className="text-red-500 text-base">{errors.email}</p>}
    </div>

    {/* Phone Number */}
    <div>
      <label className="block text-black-700 font-semibold text-lg sm:text-xl">Phone Number *</label>
      <PhoneInput
  country={"in"}
  value={formData.phone}
  onChange={handlePhoneChange}
  enableSearch={true}
  onlyCountries={["in", "us", "gb", "ca", "au"]}
  inputProps={{
    name: "phone",
    required: true,
    autoComplete: "off",
  }}
  containerClass="mt-2 w-full"
  inputClass="!w-full !pl-16 sm:!pl-20 !pr-4 !py-4 sm:!py-5 !text-lg sm:!text-xl !border !rounded-lg !focus:outline-none !focus:ring-2 !focus:ring-orange-500"
/>

      {errors.phone && <p className="text-red-500 text-base">{errors.phone}</p>}
    </div>

    {/* Alternate Contact */}
    <div>
      <label className="block text-black-700 font-semibold text-lg sm:text-xl">Alternate Contact Details</label>
      <input
        type="text"
        name="alternateContact"
        value={formData.alternateContact}
        onChange={handleChange}
        className="w-full px-4 py-3 sm:py-4 mt-2 border text-lg sm:text-xl rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        placeholder="Alternate Contact Details"
      />
    </div>

    {/* Buttons */}
    <div className="flex justify-center gap-4 sm:gap-8 mt-4 sm:mt-8">
  <button
    type="button"
    className="w-44 sm:w-64 px-12 sm:px-24 py-3 sm:py-5 text-lg sm:text-2xl bg-transparent text-orange-500 border-2 border-orange-500 rounded-xl shadow-md hover:bg-orange-500 hover:text-white transition duration-200"
    onClick={() => nav("/job-fair")}
  >
    Previous
  </button>

  <button
    type="submit"
    className="w-44 sm:w-64 px-12 sm:px-24 py-3 sm:py-5 text-lg sm:text-2xl text-white rounded-xl shadow-md transition duration-200"
    style={{
      background: "linear-gradient(to right, #FFD700, #FFA500)", // Yellow to orange gradient
    }}
    disabled={loading}
  >
    {loading ? "Submitting..." : "Next"}
  </button>
</div>



  </form>

  {/* 2/3 Indicator */}
  <div className="absolute bottom-4 right-4 text-sm text-gray-600">
    2/3
  </div>
</div>
    </div>
   
  );
};

export default JobFairForm;
