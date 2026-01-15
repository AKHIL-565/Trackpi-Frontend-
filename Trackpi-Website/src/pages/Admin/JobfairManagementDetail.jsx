import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import baseURL from "../../Api Services/baseURL";
import '../../CSS/Admin/projectManagement.css';

const JobfairManagementDetail = () => {
  const { id } = useParams(); // Get the ID from the URL
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

// Mapping objects for voucher and tool images
const voucherImageMap = {
  "1": "sales_consultation",
  "2": "operational_consultation",
  "3": "sales_trainng",
  "4": "branding_and_marketing",
};

const toolImageMap = {
  "My ToDo’s": "tool1",
  "HabitSnc": "tool2",
  "Expenzor": "tool3", 
  "DayLog": "tool4",   
};


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await baseURL.get("api/user-details/all");
        const details = response.data.data.find(item => item.company?._id === id);

        if (!details) {
          setError("User details not found for the given ID");
          return;
        }
        setUserDetails(details);
      } catch (error) {
        setError("Error fetching user details: " + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const formatDate = (dateString) => {
    if (!dateString) return "No Date Available";
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(dateString));
  };

  if (loading) return <div className="loading-spinner">Loading...</div>;
  if (error) return <div className="text-red-500">⚠️ {error}</div>;

  const { company, jobFairUser, selection } = userDetails || {};

  return (
    <div className="bg-white w-full">
      <div className="py-[40px] px-[30px] grid gap-[50px]">
        <div className="flex justify-between">
          <div className="text-[24px] font-bold">Job Fair Form Management</div>
          <div className="flex items-center gap-4">
            <div className="text-[16px] font-bold">
              {formatDate(company?.createdAt)}
            </div>
            <Link to="/admin/jobfair-management" className="text-decoration-none">
              <button className="w-[120px] h-[40px] rounded-[10px] text-white bg-[#FF9D00] flex gap-[10px] justify-center items-center">
                <img src="/assets/svg/projectManageBack.svg" alt="Back" className="m-auto" />
                <div className="text-[18px] font-semibol mr-4">Back</div>
              </button>
            </Link>
          </div>
        </div>

        {/* Company Information */}
        <div className="job1">
          <div className="text-[20px] font-bold">Company Information</div>
          
           <div className="pt-[10px] flex flex-wrap justify-between items-center w-100 gap-[20px] 2xl:gap-[90px]">
             <div className="grid gap-[15px] min-w-[300px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Company Name</div>
               <div className="text-[20px] font-bold">
                 {company?.companyName || "N/A"}
               </div>
             </div>
            <div className="grid gap-[15px] min-w-[300px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Industry/Domain Name</div>
               <div className="text-[20px] font-bold">
                {company?.industry || "N/A"}
               </div>
             </div>
             <div className="grid gap-[15px] min-w-[300px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Company Website</div>
               <div className="text-[20px] font-bold">
                 {company?.website || "N/A"}
               </div>
             </div>
           </div>

           <div className="pt-[10px] flex flex-wrap justify-between items-center w-100 gap-[20px] 2xl:gap-[90px]">
             <div className="grid gap-[15px] min-w-[300px] projectDetailsBorderDiv 2xl:grow">               <div className="text-[18px]">Company Size</div>
               <div className="text-[20px] font-bold">
                 {company?.companySize || "N/A"}
               </div>
             </div>
             <div className="grid gap-[15px] min-w-[300px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Zip Code</div>
               <div className="text-[20px] font-bold">
                 {company?.pincode || "N/A"}
               </div>
             </div>             <div className="grid gap-[15px] min-w-[300px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Country</div>
               <div className="text-[20px] font-bold">
                 {company?.country || "N/A"}
               </div>
             </div>
           </div>

           <div className="pt-[10px] flex flex-wrap items-center w-full gap-[20px] 2xl:gap-[92px]">
             <div className="grid gap-[15px] min-w-[300px] max-w-[330px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">State</div>
               <div className="text-[20px] font-bold">
                 {company?.state || "N/A"}
               </div>
             </div>
             <div className="grid gap-[15px] min-w-[300px] max-w-[330px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">City</div>
               <div className="text-[20px] font-bold">
                {company?.city || "N/A"}
               </div>
             </div>
           </div>
        </div>


        <div className="w-full h-[1.5px] bg-gray-400"></div>

        <div className="job1">
           <div className="flex justify-between mt-2">
             <div className="text-[20px] font-bold">Contact Person Details</div>
           </div>
           <div className="pt-[20px] flex flex-wrap justify-between items-center w-100 gap-[20px] 2xl:gap-[90px]">
             <div className="grid gap-[15px] min-w-[300px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Full Name</div>
               <div className="text-[20px] font-bold">
                 {jobFairUser?.fullName || "N/A"}
               </div>
             </div>
             <div className="grid gap-[15px] min-w-[300px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Designation</div>
               <div className="text-[20px] font-bold">
                 {jobFairUser?.designation || "N/A"}
               </div>
             </div>
             <div className="grid gap-[15px] min-w-[300px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Email Address</div>
               <div className="text-[20px] font-bold">
                 {jobFairUser?.email || "N/A"}
               </div>
             </div>
           </div>

           <div className="pt-[10px] flex flex-wrap items-center w-full gap-[20px] 2xl:gap-[92px]">
             <div className="grid gap-[15px] min-w-[300px] max-w-[330px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Phone Number</div>
               <div className="text-[20px] font-bold">
                 {jobFairUser?.phone || "N/A"}
               </div>
             </div>
             <div className="grid gap-[15px] min-w-[300px] max-w-[330px] projectDetailsBorderDiv 2xl:grow">
               <div className="text-[18px]">Alternate Contact</div>               <div className="text-[20px] font-bold">
                 {jobFairUser?.alternateContact || "N/A"}
               </div>
             </div>
          </div>
         </div>

         <div className="w-full h-[.5px] bg-gray-400 "></div>

        {/* Vouchers */}
        <div className="flex flex-col ">
          <div className="text-[20px] font-bold leading-tight mb-0">Vouchers</div>
          <div className="flex gap-4 items-center p-0 mt-0 h-[220px]">
          {selection?.selectedVouchers?.map((voucher, index) => {
              // Use the mapping to get the proper image file name
              const imageName = voucherImageMap[voucher] || "default";
              return (
                <img
                  key={index}
                  src={`/assets/svg/${imageName}.svg`}  
                  alt={`Voucher ${index + 1}`}
                  className="w-[500px] h-[400px] rounded-lg shadow-md m-0 p-0"
                  onError={(e) => { e.target.src = "/assets/svg/default.svg"; }}
                />
              );
            })}
            
          </div>
        </div>

        <div className="w-full h-[1.5px] bg-gray-400 "></div>

        {/* Apps */}
        <div className="text-[20px] font-bold ">Apps</div>
        <div className="flex gap-4">
        {selection?.selectedTools?.map((tool, index) => {
            // Map the tool title to its corresponding image name
            const imageName = toolImageMap[tool] || "default";
            return (
              <img
                key={index}
                src={`/assets/images/${imageName}.png`}
                alt={`Tool ${index + 1}`}
                className="w-[500px] h-[250px] rounded-lg shadow-md"
                onError={(e) => { e.target.src = "/assets/images/default.jpg"; }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default JobfairManagementDetail; 
