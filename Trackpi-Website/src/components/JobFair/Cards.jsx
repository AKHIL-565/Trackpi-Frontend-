import { useState, useEffect } from "react";
import ToolCard from "./ToolCard";
import { AiOutlineInfoCircle } from "react-icons/ai";
import '../../CSS/JobFair/Voucherpage.css';
import { getSelection, saveSelection } from "../../Api Services/selectionApi";
import { useNavigate } from "react-router-dom";


const toolsData = [
  {
    title: "My ToDo’s",
    subtitle: "To Do App",
    description: "My ToDo’s helps you stay organized, boost productivity and enhance team collaboration with effective task management and reminders.",
    logo: "trackpi_logo.png"
  },
  {
    title: "HabitSnc",
    subtitle: "Habit Tracker",
    description: "Build and maintain positive habits with progress tracking and stay motivated in building positive habits for Your growth.",
    logo: "trackpi_logo.png"
  },
  {
    title: "Expenzor",
    subtitle: "Personal Expense Tracker",
    description: "Expenzor lets you easily manage and categorize expenses, providing insights to help with budgeting.",
    logo: "trackpi_logo.png"
  },
  {
    title: "DayLog",
    subtitle: "Digital Diary / Journal",
    description: "Securely record thoughts, notes, and important events, Maintain personal or work-related notes.",
    logo: "trackpi_logo.png"
  }
];


const Cards = ({ selectedTools, onToolSelection, noGift, onNoGiftChange,selectedVouchers  }) => {
  const [checkedState, setCheckedState] = useState(new Array(toolsData.length).fill(false));
  const navigate = useNavigate(); 
  // Update checkedState when selectedTools changes
  useEffect(() => {
    const fetchSelections = async () => {
      try {
        const response = await getSelection();

        // Update checkedState if needed based on the response
        const updatedCheckedState = toolsData.map(tool =>
          response.data.selectedTools?.includes(tool.title) || false
        );
        setCheckedState(updatedCheckedState);
      } catch (error) {
        console.error("Error fetching selections:", error.message);
      }
    };

    fetchSelections();
  }, []);
  // Handle tool selection
  const handleCheckboxChange = (index) => {
    const selectedCount = checkedState.filter(Boolean).length;
  
  if (!checkedState[index] && selectedCount >= 2) {
    // Prevent selecting more than 2 cards
    return;
  }
    const updatedCheckedState = checkedState.map((item, idx) =>
      idx === index ? !item : item
    );
    setCheckedState(updatedCheckedState);
    const selectedTools = toolsData.filter((tool, idx) => updatedCheckedState[idx]).map(tool => tool.title);
    onToolSelection(selectedTools);
  };

  // Handle save
  const handleSave = async () => {
    const companyId = localStorage.getItem("companyId"); // Get companyId from localStorage

    if (!companyId) {
      console.error("Error: Missing companyId. Cannot save selection.");
      return;
    }

    const selectionData = {
      companyId,
      selectedVouchers, // Pass selectedVouchers from parent
      selectedTools,
      noGift,
    };
    console.log("Sending data to backend:", JSON.stringify(selectionData, null, 2));
    try {
      const response = await saveSelection(selectionData);
      console.log("Response from backend:", response.data); 
      
      navigate("/job-fair/close");
    } catch (error) {
      console.error("Error saving selections:", error.message);
    }
  };

  return (
    <div className="cardbody flex flex-column justify-center items-center min-h-screen mt-5 sm:mt-6 px-4 w-full max-w-[2000px] mx-auto ">
      <div className="gray-background rounded-xl p-10 w-full sm:w-[calc(100%+120px)] mx-auto sm:max-w-[3000px]">

     <div className="flex justify-center items-center w-full flex-col sm:flex-row">
  <div className="flex-1 text-center">
    <h2 className="excl text-lg font-bold sm:text-xl lg:text-3xl flex items-center justify-center">
    Exclusive Employee Engagement Tools
      <AiOutlineInfoCircle className="text-black-600 text-md font-bold ml-2" />
    </h2>
  </div>
  {/* Selected Tools Counter */}
  <div className="exclu text-gray-700 text-sm sm:text-base font-medium whitespace-nowrap mt-2 sm:mt-0 flex justify-end w-full sm:w-auto">
  {checkedState.filter(Boolean).length} / 2 Selected
</div>
</div>

        {/* Cards Grid */}
        <div className=" cardlevel ">
          {toolsData.map((tool, index) => (
            <ToolCard
              key={index}
              {...tool}
              isChecked={checkedState[index]}
              onCheckboxChange={() => handleCheckboxChange(index)}
              isDisabled={!checkedState[index] && checkedState.filter(Boolean).length >= 2}
            />
          ))}
        </div>

        {/* Footer Text */}
        <p className="hidden sm:block text-center text-xl text-black font-medium mt-6">
          The apps will be branded with your company logo and customized <span className="text-red-600">*</span>    
          <br />
          color theme for employee use. 
        </p>

        {/* Mobile View Description */}
        <p className="apps block sm:hidden text-center text-xs  text-black font-medium mt-2">
          The apps will be branded with your company logo and <span className="text-red-600">*</span>
          <br />
          customized color theme for employee use. 
        </p>
        </div>
          {/* Checkbox Section */}
      
        
          <div className="w-full flex justify-end mt-4"> {/* Added mt-4 for margin-top */}
  <div className="don flex items-center">
    <input
      type="checkbox"
      className="w-5 h-5 border rounded mr-2"
      checked={noGift}
      onChange={(e) => onNoGiftChange(e.target.checked)}
    />
    <label className=" text-gray-900 text-lg font-bold">
      I don’t want any complimentary gift
    </label>
  </div>
</div>

<div>
        <div className="mt-6  p-4 flex flex-col items-center">
          <div className="space-y-4 w-full">
            <div className="regi flex items-start">
              <input type="checkbox" className="w-5 h-5 border rounded mr-2 flex-shrink-0" />
              <label className="text-gray-900 text-lg whitespace-normal break-words">
              By registering, I agree to the terms and conditions of Trackpi's Online Job Fair.
              </label>
            </div>
            <div className="regi flex items-start">
              <input type="checkbox" className="w-5 h-5 border rounded mr-2 flex-shrink-0" />
              <label className="text-gray-900 text-lg whitespace-normal break-words">
              By registering, I consent to receive updates and promotional emails from Trackpi.
              </label>
            </div>
          </div>
          <div className="mt-6 flex justify-center">
            <button onClick={handleSave} className="bg-gradient-to-r from-[#FEDC3F] to-[#FE8900] text-white font-bold py-2 px-20 text-xl rounded-md">
              Register
            </button>
          </div>
        </div>
      </div>
      <div className="page-indicator">3/3</div>

    </div>   
  );
};

export default Cards;