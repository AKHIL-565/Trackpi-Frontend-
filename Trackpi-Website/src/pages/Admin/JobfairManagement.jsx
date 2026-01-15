import { useState, useEffect } from "react";
import { FiExternalLink, FiUpload } from "react-icons/fi";
import baseURL from "../../Api Services/baseURL";
import { Puff } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";

function JobfairManagement() {
  const [companies, setCompanies] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refresh, setRefresh] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    // Fetch Companies
    const fetchCompanies = async () => {
      try {
        const response = await baseURL.get("/api/jobfair/companies/getAllCompanies");
        setCompanies(response.data);
      } catch (err) {
        setError("Failed to load Companies");
        console.error("Error fetching companies:", err.message); // Log error details
      } finally {
        setLoading(false);
      }
    };

    // Fetch Users
    const fetchUsers = async () => {
      try {
        const response = await baseURL.get("/api/jobfair/users/getAllUsers");
        console.log("Users API Response:", response.data);

        // Extract the correct users array
        const usersData = Array.isArray(response.data?.data) ? response.data.data : response.data;

        if (!Array.isArray(usersData)) {
          console.warn("Unexpected response format:", response.data);
          return;
        }

        // Create a mapping of companyId._id -> user email
        const usersMap = usersData.reduce((acc, user) => {
          if (user.companyId?._id) {
            acc[user.companyId._id] = user.email; // Store email against companyId
          }
          return acc;
        }, {});

        setUsers(usersMap); // Store users as an object for quick lookup
      } catch (err) {
        console.error("Error fetching users:", err.message);
        setError(`Failed to load Users: ${err.message}`);
      }
    };


    fetchCompanies();
    fetchUsers();
  }, [refresh]);

  // Group companies by creation date
  const groupedCompanies = companies.reduce((acc, company) => {
    const date = company.createdAt.split("T")[0]; // Extract date
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(company);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedCompanies).sort((a, b) => new Date(b) - new Date(a));

  // Export Data as CSV
  const handleExportCSV = () => {
    if (companies.length === 0) {
      console.warn("No data available to export.");
      return;
    }

    // Define CSV headers
    const headers = [
      "Sl No",
      "Company Name",
      "Industry / Domain",
      "Company Website",
      "Company Size",
      "Email ID",
      "Created Date",
    ];

    // Convert data to CSV format
    const csvRows = [headers.join(",")]; // Add headers as first row

    let serialNumber = 1;
    sortedDates.forEach((date) => {
      groupedCompanies[date].forEach((company) => {
        const row = [
          serialNumber++, // Sl No
          company.companyName, // Company Name
          company.industry, // Industry
          company.website, // Website
          company.companySize, // Company Size
          users[company._id] ? users[company._id] : "No email found", // Email
          formatDate(date), // Formatted Created Date
        ];
        csvRows.push(row.join(",")); // Join row with commas
      });
    });

    // Create a CSV file
    const csvString = csvRows.join("\n");
    const blob = new Blob([csvString], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    // Create a temporary download link
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "jobfair_companies.csv"); // Set filename
    document.body.appendChild(link);
    link.click();

    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
      .format(date)
      .replace(/am|pm/, (match) => match.toUpperCase());
  };
  const handleViewDetails = (companyId) => {
        navigate(`/admin/jobfair-management/${companyId}`);
       };
  return (
    <div className="bg-white w-full">
      {/* Header Section */}
      <div className="py-10 px-8 grid gap-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Jobfair Management</h1>
          <button
            className="px-4 py-2 rounded-lg flex items-center gap-3 font-bold text-white bg-[#FF9D00]"
            onClick={handleExportCSV}
          >
            <FiUpload size={20} />
            Export
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center mt-12 h-screen">
          <Puff visible={true} height="80" width="80" color="#FF9D00" ariaLabel="puff-loading" />
        </div>
      )}

      {/* Error Message */}
      {error && !loading && <p className="text-red-500 text-center">{error}</p>}

      {/* Empty State */}
      {!loading && companies.length === 0 && <p className="text-center text-gray-600">No companies available.</p>}

      {/* Companies Table */}
      {!loading && companies.length > 0 && (
        <div className="py-4 grid gap-6">
          {sortedDates.map((date) => (
            <div key={date} className="grid gap-4">
              <h2 className="text-[#FF9D00] text-lg font-semibold">{formatDate(date)}</h2>

              <div className="relative shadow-md sm:rounded-lg">
                <div className="table-wrapper">
                  <table className="w-full text-sm text-left rtl:text-right text-gray-500">
                    <thead className="text-md font-bold text-black uppercase">
                      <tr>
                        <th className="text-center w-1/12">Sl No</th>
                        <th className="text-center w-1/5">Company Name</th>
                        <th className="text-center w-1/6">Industry / Domain</th>
                        <th className="text-center w-1/6">Company Website</th>
                        <th className="text-center w-1/6">Company Size</th>
                        <th className="text-center w-1/5">Email ID</th>
                        <th className="text-center w-1/6">View</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groupedCompanies[date].map((company, index) => (
                        <tr key={company._id} className="bg-white text-md font-semibold text-black hover:bg-gray-50">
                          <td className="text-center">{index + 1}</td>
                          <td className="px-2 py-3 text-center">{company.companyName}</td>
                          <td className="px-2 py-3 text-center">{company.industry}</td>
                          <td className="px-2 py-3 text-center">{company.website}</td>
                          <td className="px-2 py-3 text-center">{company.companySize}</td>
                          <td className="px-2 py-3 text-center">
                            {users[company._id] ? users[company._id] : "No email found"}
                          </td>
                          <td className="text-[#FF9D00] font-bold text-center cursor-pointer px-2 py-3">
                            <div className="flex justify-center gap-2" onClick={() => handleViewDetails(company._id)}>
                              View Details <FiExternalLink size={20} />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobfairManagement;

// import React, { useState, useEffect } from "react";
// import { FiExternalLink, FiUpload } from "react-icons/fi";
// import baseURL from "../../Api Services/baseURL";
// import { Puff } from "react-loader-spinner";

// import axios from "axios";
// import { useNavigate } from "react-router-dom";


// function JobfairManagement() {
//   const navigate = useNavigate();
//   const [companies, setCompanies] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [refresh, setRefresh] = useState("");

//   useEffect(() => {
//     // Fetch Companies
//     const fetchCompanies = async () => {
//       try {
//         const response = await baseURL.get("/api/jobfair/companies/getAllCompanies");
//         setCompanies(response.data);
//       } catch (err) {
//         setError("Failed to load Companies");
//         console.error("Error fetching companies:", err.message); // Log error details
//       } finally {
//         setLoading(false);
//       }
//     };

//     // Fetch Users
//     const fetchUsers = async () => {
//       try {
//         const response = await baseURL.get("/api/jobfair/users/getAllUsers");
//         console.log("Users API Response:", response.data);

//         // Extract the correct users array
//         const usersData = Array.isArray(response.data?.data) ? response.data.data : response.data;

//         if (!Array.isArray(usersData)) {
//           console.warn("Unexpected response format:", response.data);
//           return;
//         }

//         // Create a mapping of companyId._id -> user email
//         const usersMap = usersData.reduce((acc, user) => {
//           if (user.companyId?._id) {
//             acc[user.companyId._id] = user.email; // Store email against companyId
//           }
//           return acc;
//         }, {});

//         setUsers(usersMap); // Store users as an object for quick lookup
//       } catch (err) {
//         console.error("Error fetching users:", err.message);
//         setError(`Failed to load Users: ${err.message}`);
//       }
//     };


//     fetchCompanies();
//     fetchUsers();
//   }, [refresh]);

//   // Group companies by creation date
//   const groupedCompanies = companies.reduce((acc, company) => {
//     const date = company.createdAt.split("T")[0]; // Extract date
//     if (!acc[date]) {
//       acc[date] = [];
//     }
//     acc[date].push(company);
//     return acc;
//   }, {});

//   const sortedDates = Object.keys(groupedCompanies).sort((a, b) => new Date(b) - new Date(a));

//   // Export Data as CSV
//   const handleExportCSV = () => {
//     if (companies.length === 0) {
//       console.warn("No data available to export.");
//       return;
//     }

//     // Define CSV headers
//     const headers = [
//       "Sl No",
//       "Company Name",
//       "Industry / Domain",
//       "Company Website",
//       "Company Size",
//       "Email ID",
//       "Created Date",
//     ];

//     // Convert data to CSV format
//     const csvRows = [headers.join(",")]; // Add headers as first row

//     let serialNumber = 1;
//     sortedDates.forEach((date) => {
//       groupedCompanies[date].forEach((company) => {
//         const row = [
//           serialNumber++, // Sl No
//           company.companyName, // Company Name
//           company.industry, // Industry
//           company.website, // Website
//           company.companySize, // Company Size
//           users[company._id] ? users[company._id] : "No email found", // Email
//           formatDate(date), // Formatted Created Date
//         ];
//         csvRows.push(row.join(",")); // Join row with commas
//       });
//     });

//     // Create a CSV file
//     const csvString = csvRows.join("\n");
//     const blob = new Blob([csvString], { type: "text/csv" });
//     const url = window.URL.createObjectURL(blob);

//     // Create a temporary download link
//     const link = document.createElement("a");
//     link.href = url;
//     link.setAttribute("download", "jobfair_companies.csv"); // Set filename
//     document.body.appendChild(link);
//     link.click();

//     // Cleanup
//     document.body.removeChild(link);
//     window.URL.revokeObjectURL(url);
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return new Intl.DateTimeFormat("en-GB", {
//       day: "2-digit",
//       month: "2-digit",
//       year: "numeric",
//     }).format(date);
//   };

//   const formatTime = (dateString) => {
//     const date = new Date(dateString);
//     return new Intl.DateTimeFormat("en-GB", {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     })
//       .format(date)
//       .replace(/am|pm/, (match) => match.toUpperCase());
//   };
   
//   const handleViewDetails = (companyId) => {
//     navigate(`/admin/jobfair-management/${companyId}`);
//   };

//   return (
//     <div className="bg-white w-full">
//       {/* Header Section */}
//       <div className="py-10 px-8 grid gap-6">
//         <div className="flex justify-between items-center">
//           <h1 className="text-2xl font-bold">Jobfair Management</h1>
//           <button
//             className="px-4 py-2 rounded-lg flex items-center gap-3 font-bold text-white bg-[#FF9D00]"
//             onClick={handleExportCSV}
//           >
//             <FiUpload size={20} />
//             Export
//           </button>
//         </div>
//       </div>

//       {/* Loading State */}
//       {loading && (
//         <div className="flex justify-center items-center mt-12 h-screen">
//           <Puff visible={true} height="80" width="80" color="#FF9D00" ariaLabel="puff-loading" />
//         </div>
//       )}

//       {/* Error Message */}
//       {error && !loading && <p className="text-red-500 text-center">{error}</p>}

//       {/* Empty State */}
//       {!loading && companies.length === 0 && <p className="text-center text-gray-600">No companies available.</p>}

//       {/* Companies Table */}
//       {!loading && companies.length > 0 && (
//         <div className="py-4 grid gap-6">
//           {sortedDates.map((date) => (
//             <div key={date} className="grid gap-4">
//               <h2 className="text-[#FF9D00] text-lg font-semibold">{formatDate(date)}</h2>

//               <div className="relative shadow-md sm:rounded-lg">
//                 <div className="table-wrapper">
//                   <table className="w-full text-sm text-left rtl:text-right text-gray-500">
//                     <thead className="text-md font-bold text-black uppercase">
//                       <tr>
//                         <th className="text-center w-1/12">Sl No</th>
//                         <th className="text-center w-1/5">Company Name</th>
//                         <th className="text-center w-1/6">Industry / Domain</th>
//                         <th className="text-center w-1/6">Company Website</th>
//                         <th className="text-center w-1/6">Company Size</th>
//                         <th className="text-center w-1/5">Email ID</th>
//                         <th className="text-center w-1/6">View</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {groupedCompanies[date].map((company, index) => (
//                         <tr key={company._id} className="bg-white text-md font-semibold text-black hover:bg-gray-50">
//                           <td className="text-center">{index + 1}</td>
//                           <td className="px-2 py-3 text-center">{company.companyName}</td>
//                           <td className="px-2 py-3 text-center">{company.industry}</td>
//                           <td className="px-2 py-3 text-center">{company.website}</td>
//                           <td className="px-2 py-3 text-center">{company.companySize}</td>
//                           <td className="px-2 py-3 text-center">
//                             {users[company._id] ? users[company._id] : "No email found"}
//                           </td>
//                           <td className="text-[#FF9D00] font-bold text-center cursor-pointer px-2 py-3">
//                             <div className="flex justify-center gap-2"  onClick={() => handleViewDetails(company._id)}>
//                               View Details <FiExternalLink size={20} />
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default JobfairManagement;
