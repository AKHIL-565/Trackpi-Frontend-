import { useState,useEffect } from "react";
import Header from "../../components/JobFair/Header";
import VoucherSection from "./VoucherSection";
import Cards from "../../components/JobFair/Cards";
import '../../CSS/JobFair/EmployeeCard.css';
import { getSelection } from "../../Api Services/selectionApi";

const EmployeeCard = () => {
  const [selectedVouchers, setSelectedVouchers] = useState([]); // State for selected vouchers
  const [selectedTools, setSelectedTools] = useState([]); // State for selected tools
  const [noGift, setNoGift] = useState(false); // State for "no gift" checkbox



  // Function to handle voucher selection
  const handleVoucherSelection = (id) => {
    if (selectedVouchers.includes(id)) {
      setSelectedVouchers(selectedVouchers.filter((voucher) => voucher !== id));
    } else if (selectedVouchers.length < 2) {
      setSelectedVouchers([...selectedVouchers, id]);
    }
  };
  useEffect(() => {
    const fetchSelections = async () => {
      try {
        const response = await getSelection();
        const { selectedVouchers, selectedTools, noGift } = response.data;
  
        // Update states with backend data
        setSelectedVouchers(selectedVouchers || []);
        setSelectedTools(selectedTools || []);
        setNoGift(noGift || false);
  
        console.log("Fetched selections:", response.data);
      } catch (error) {
        console.error("Error fetching selections:", error.message);
      }
    };
  
    fetchSelections();
  }, []); // Runs only once on component mount
  

  // Function to handle tool selection
  const handleToolSelection = (tools) => {
    setSelectedTools(tools);
  };

  // Function to handle "no gift" checkbox
  const handleNoGiftChange = (checked) => {
    setNoGift(checked);
  };

  return (
    <div className="fullgap flex flex-col min-h-screen w-full items-center mx-auto jobfair-bg ">
      <div className="w-full">
        <Header />
      </div>
      <div className="mt-5 w-full max-w-[80%] mx-auto">
        {/* Pass selectedVouchers and handleVoucherSelection to VoucherSection */}
        <VoucherSection
          selectedVouchers={selectedVouchers}
          onVoucherSelection={handleVoucherSelection}
        />
      </div>
      <div>
        {/* Pass selectedTools, handleToolSelection, and noGift to Cards */}
        <Cards
          selectedTools={selectedTools}
          onToolSelection={handleToolSelection}
          noGift={noGift}
          onNoGiftChange={handleNoGiftChange}
          selectedVouchers={selectedVouchers} 
        />
      </div>

    </div>
  );
};

export default EmployeeCard;



