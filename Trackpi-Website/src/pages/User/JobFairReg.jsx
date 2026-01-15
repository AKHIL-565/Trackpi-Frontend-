import { useState } from "react";
import HeaderSection from "../../components/JobFair/Header";
import { useNavigate } from "react-router-dom";
import { registerCompany } from "../../Api Services/jobfairApi";
import "../../CSS/JobFair/jobfairreg.css";

function JobFairReg() {
  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    website: "",
    pincode: "",
    country: "",
    state: "",
    city: "",
    companySize: "",
  });

  const [errors, setErrors] = useState({});
  const [isPincodeValid, setIsPincodeValid] = useState(true);
  const navigate = useNavigate();

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.companyName) tempErrors.companyName = "Company name is required";
    if (!formData.industry) tempErrors.industry = "Industry is required";
    if (!formData.website) tempErrors.website = "Website is required";
    if (!formData.companySize) tempErrors.companySize = "Company size is required";
    if (!formData.pincode) tempErrors.pincode = "Pincode is required";
    if (formData.pincode.length !== 6) tempErrors.pincode = "Pincode must be 6 digits";
    if (!isPincodeValid) tempErrors.pincode = "Invalid pincode";
    if (formData.website && !/^www\.[^\s]+(\.[^\s]+)+$/.test(formData.website)) {
      tempErrors.website = "Invalid website URL";
    }


    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };
const fetchLocationDetails = async (pin) => {
    if (pin.length !== 6) return;

    try {
      const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await response.json();

      if (data[0].Status === "Success" && data[0].PostOffice.length > 0) {
        const postOffice = data[0].PostOffice[0];
        setFormData((prev) => ({
          ...prev,
          city: postOffice.Name || "Unknown",
          district: postOffice.District || "Unknown",
          state: postOffice.State || "Unknown",
          country: "India",
        }));
        setIsPincodeValid(true);
      } else {
        setIsPincodeValid(false);
        setFormData((prev) => ({
          ...prev,
          city: "",
          district: "",
          state: "",
          country: "",
        }));
      }
    } catch (error) {
      console.error("Error fetching location:", error);
      setIsPincodeValid(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "pincode" && value.length === 6) {
      fetchLocationDetails(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await registerCompany(formData);
      console.log("Form submitted:", response.data);

      // Assuming the response contains a companyId, store it in localStorage
      const companyId = response.data.companyId; // Adjust based on actual response
      if (companyId) {
        localStorage.setItem("companyId", companyId); // Store company ID in localStorage
      }


      navigate("/job-fair/user");
    } catch (error) {
      console.error("Error submitting form:", error.response?.data || error.message);
    }
  };

  return (
    <>
      <div className="cnt min-h-screen w-full flex flex-col items-center justify-start overflow-x-hidden overflow-y-auto p-10 bg-cover bg-top bg-no-repeat">
        <HeaderSection />
        <br />
        <div className="form-container  ">
          <form onSubmit={handleSubmit}>
            <h3 className="form-title">Company Information</h3>

            {/* Company Name */}
            <div className="form-group">
              <label className="label-text text-black font-bold">
                Company Name <span className="text-danger">*</span>
              </label>
              {errors.companyName && <span className="error-text">{errors.companyName}</span>}
              <input
                type="text"
                name="companyName"
                className="custom-Input mb-3"
                placeholder="Enter your company name"
                value={formData.companyName}
                onChange={handleChange}
              />
              
            </div>


            {/* Industry */}
            <div className="form-group">
              <label className="label-text text-black font-bold">
                Industry/Domain Name <span className="text-danger">*</span>
              </label>
              {errors.industry && <span className="error-text">{errors.industry}</span>}
              <select name="industry" className="custom-Select mb-3" value={formData.industry} onChange={handleChange}>
                <option value="">Select Industry</option>
                {[
                  "Healthcare & Pharmaceuticals",
                  "Information Technology (IT) & Services",
                  "Financial Services",
                  "Education & E-Learning",
                  "Manufacturing & Engineering",
                  "Retail & E-commerce",
                ].map((industry) => (
                  <option key={industry} value={industry}>
                    {industry}
                  </option>
                ))}
              </select>
              
            </div>

            {/* Website */}
            <div className="form-group">
              <label className="label-text text-black font-bold">Company Website <span className="text-danger">*</span></label>
              
              {errors.website && <span className="error-text mb-">{errors.website}</span>}
              <input
                type="text"
                name="website"
                className="custom-Input mb-3"
                placeholder="www.yourcompany.com"
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            {/* Company Size */}
            <div className="form-group">
              <label className="label-text text-black font-bold">
                Company Size <span className="text-danger">*</span>
              </label>
              {errors.companySize && <span className="error-text">{errors.companySize}</span>}
              <select name="companySize" className="custom-Select mb-3" value={formData.companySize} onChange={handleChange}>
                <option value="">Select Company Size</option>
                {["1-10", "11-50", "101-500", "1001-5,000", "5001-10,000", "10000+"].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              
            </div>

            {/* Location Fields */}
            <label className="label-text text-black ">Company Location <span className="text-danger">*</span></label>
            {errors.pincode && <span className="error-text">{errors.pincode}</span>}
            <div className="location-grid">
            
              <input type="text" name="pincode" className="custom-Input" placeholder="Pin Code" value={formData.pincode} onChange={handleChange} />
              
              <input type="text" name="country" className="custom-Input" placeholder="Country" value={formData.country} readOnly />
              <input type="text" name="state" className="custom-Input" placeholder="State" value={formData.state} readOnly />
              <input type="text" name="city" className="custom-Input" placeholder="City" value={formData.city} readOnly />
            </div>

            {/* Buttons */}
            <div className="button-container flex justify-center items-center my-5">
              <button type="submit" className="bt">Next</button>
            </div>

            <div className="page-indicator">1/3</div>

          </form>




        </div>

      </div>
    </>
  );
}

export default JobFairReg;