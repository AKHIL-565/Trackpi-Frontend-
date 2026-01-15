import '../../CSS/JobFair/Voucherpage.css';

const ToolCard = ({ title, subtitle, description, isChecked, onCheckboxChange, isDisabled }) => {
  return (
    <div
      className={`tool-card rounded-[20px] bg-gradient-to-r from-[#FEDC3F] to-[#FE8900] shadow-md flex flex-col relative p-2 sm:p-8 max-w-[250px] sm:max-w-[530px] transition-all duration-300 ${
        isDisabled ? "opacity-50 blur-sm pointer-events-none" : ""
      }`}
    >
      {/* Checkbox in top-right corner */}
      <div className="absolute top-2 right-2 sm:top-4 sm:right-4">
        <input 
          type="checkbox" 
          className="w-4 h-4 sm:w-5 sm:h-5 border-1 rounded-[7px] border-black rounded-md appearance-none checked:bg-yellow checked:border-black checked:after:content-['\2713'] checked:after:text-black checked:after:text-xs checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:transform checked:after:-translate-x-1/2 checked:after:-translate-y-1/2" 
          checked={isChecked} 
          onChange={onCheckboxChange} 
          disabled={isDisabled} // Optional: disable checkbox directly too
        />
      </div>

      {/* Logo & Title Section */}
      <div className="flex justify-start space-x-4 mr-10 sm:mr-10 sm:ml-0 ml-2">
        <div className="logocon bg-white rounded-full flex items-center justify-center shadow-md w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14">
          <img src="/assets/images/trackpil.png" alt="Logo" className="w-3 h-3 sm:w-8 sm:h-8 md:w-10 md:h-10 object-contain rounded-full" />
        </div>
        <h1 className="myodo font-bold text-lg sm:text-2xl md:text-3xl text-black">{title}</h1>
      </div>

      {/* Description Section */}
      <div className="mt-2 flex-grow sm:ml-0 ml-2">
        <h4 className="font-montserrat font-bold text-sm sm:text-lg md:text-xl text-black">{subtitle}</h4>
        <p className="text-sm sm:text-lg md:text-xl font-medium text-black mt-1 sm:mt-2">{description}</p>
      </div>

      {/* Info Icon at Bottom Right */}
      <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-6 w-4 h-4 sm:w-5 sm:h-5 border border-white rounded-full flex items-center justify-center shadow-md">
        <span className="text-white text-xs sm:text-sm font-bold">i</span>
      </div>
    </div>
  );
};

export default ToolCard;
