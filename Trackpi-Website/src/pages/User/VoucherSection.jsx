import { useState } from "react";
import { AiOutlineInfoCircle } from "react-icons/ai";
import "../../CSS/JobFair/Voucherpage.css";

const vouchers = [
  { id: 1, title: "Sales Consultation", image: "/assets/svg/sales_consultation.svg" },
  { id: 2, title: "Operational Consultation", image: "/assets/svg/operational_consultation.svg" },
  { id: 3, title: "Sales Training Workshop", image: "/assets/svg/sales_trainng.svg" },
  { id: 4, title: "Branding & Marketing Consultation", image: "/assets/svg/branding_and_marketing.svg" },
];

const VoucherSection = () => {
  const [selectedVouchers, setSelectedVouchers] = useState([]);

  const onVoucherSelection = (id) => {
    if (selectedVouchers.includes(id)) {
      setSelectedVouchers(selectedVouchers.filter((v) => v !== id));
    } else if (selectedVouchers.length < 2) {
      setSelectedVouchers([...selectedVouchers, id]);
    }
  };

  return (
    <div className="cardbo flex flex-column justify-center items-center min-h-screen w-full md:max-w-[91%] ml-12">
      <h2 className="chooseh text-center text-5xl md:text-5xl sm:text-2xl font-medium text-black whitespace-nowrap" style={{ fontFamily: "'Secular One', sans-serif" }}>
        Choose Your Complimentary Gifts!
      </h2>

      <div className="w-full sm:w-[800px] md:w-[1200px] lg:w-[1200px] mx-auto py-6">
        <p className="choose font-medium text-center text-2xl md:text-base sm:text-lg text-black-900 mb-4" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          To thank you for taking the first step in participating in our online job fair, we have a number of <br />
          special and free gifts that we believe will aid in the expansion and effectiveness of your business.
        </p>
      </div>

      <div className="vse bg-[#0A0A0A33] rounded-[40px] p-15 mb-2 sm:mb-6 w-full sm:w-[calc(100%+120px)] mx-auto relative left-1/2 transform -translate-x-1/2 py-4">
        <div className="flex justify-center items-center w-full flex-col sm:flex-row">
          <div className="flex-1 text-center">
            <h2 className="spec text-xl font-bold sm:text-xl lg:text-4xl flex items-center justify-center py-2">
              Special Offers on Trackpi Services 
              <AiOutlineInfoCircle className="text-black-600 text-md font-bold ml-2" />
            </h2>
          </div>
          <div className="selected-counter mr-4">
            {selectedVouchers.length} / 2 Selected
          </div>
        </div>

        <div className="vs grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 max-w-[1200px] mx-auto">
          {vouchers.map((voucher) => {
            const isSelected = selectedVouchers.includes(voucher.id);
            const isDisabled = selectedVouchers.length >= 2 && !isSelected;

            return (
              <div
                key={voucher.id}
                className={`relative flex flex-row sm:flex-col items-center w-full p-2 sm:items-start sm:justify-start ${isDisabled ? "blurred" : ""}`}
                onClick={() => !isDisabled && onVoucherSelection(voucher.id)}
              >
                <input
                  type="checkbox"
                  id={voucher.id}
                  className="w-[16px] h-[16px] border-[2px] border-white rounded-[6px] appearance-none checked:bg-white checked:border-black checked:after:content-['\2713'] checked:after:text-black checked:after:text-xs checked:after:absolute checked:after:left-1/2 checked:after:top-1/2 checked:after:transform checked:after:-translate-x-1/2 checked:after:-translate-y-1/2 
                  mr-1 sm:w-6 sm:h-6 sm:absolute sm:top-[-22px] sm:right-0 sm:mr-1"
                  checked={isSelected}
                  readOnly
                />
                <img
                  src={voucher.image}
                  alt={voucher.title}
                  className="vouch w-full max-w-[650px] rounded-md py-2"
                />
              </div>
            );
          })}
        </div>

        <p className="hidden sm:block text-center text-xl text-black font-medium mt-8 py-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          Choose any 2 vouchers from the 4 options above, and note that each <span className="text-red-600">*</span><br />
          voucher is valid for single use only.
        </p>

        <p className="block sm:hidden text-center text-xs text-black font-medium mt-6">
          Choose any 2 vouchers from the 4 options above, and <span className="text-red-600">*</span><br />
          note that each voucher is valid for single use only.
        </p>
      </div>
    </div>
  );
};

export default VoucherSection;