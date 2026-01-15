import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../CSS/employverification.css';
import baseURL from '../../Api Services/baseURL';
import HeaderBanner from '../../components/User/HeaderBanner';
import ConnectButtons from '../../components/ConnectButtons';
import { Helmet } from 'react-helmet-async';
import Breadcrumbs from '../../components/Breadcrumbs';

function EmployeeVerification() {
 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [verifyInput, setVerifyInput] = useState('');
  const [employeeData, setEmployeeData] = useState({});
 
  
  // Captcha state
  const [showCaptcha, setShowCaptcha] = useState(false);  //Controls whether to display the captcha input UI.
  const [captchaVerified, setCaptchaVerified] = useState(false);  //Boolean flag to track if captcha is successfully verified
  const [captcha, setCaptcha] = useState('');
  const [userInput, setUserInput] = useState('');
  const [captchaError, setCaptchaError] = useState('');  //	Stores error messages for validation failures.

  const navigate = useNavigate();

  // Generate a random captcha string (letters and numbers)
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  // Initialize captcha when checkbox is checked
  useEffect(() => {
    if (showCaptcha) {
      setCaptcha(generateCaptcha());
      setUserInput('');
      setCaptchaError('');
    }
  }, [showCaptcha]);

  const handleSubmitVerify = async e => {
    e.preventDefault();
    
    if (verifyInput.length === 0) {
        setError("Please fill the field");
        return;
    } 
    
    if (verifyInput.length !== 11 || !verifyInput.startsWith('TPEID')) {
        setError("Invalid format! Must start with 'TPEID' followed by 6 digits.");
        return;
    }

    if (!captchaVerified) {
        setError("Please complete the captcha verification");
        return;
    }

    setError(""); // Clear error if valid
    verifyEmployee();
  };

  const handleCaptchaSubmit = () => {
    if (userInput.trim() === captcha) {
      setCaptchaVerified(true);
      setShowCaptcha(false); // Hide captcha interface after verification
    } else {
      setCaptchaError('Incorrect captcha. Please try again.');
      setCaptcha(generateCaptcha());
      setUserInput('');
    }
  };

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setUserInput('');
    setCaptchaError('');
  };

  const verifyEmployee = async () => {
    setLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const response = await baseURL.get(
        `/api/employee/employeedetail/${verifyInput}`
      );

      if (response.status === 200) {
        const employee = response.data;
        setEmployeeData(employee);

        switch (employee.category) {
          case 'intern':
            navigate('/employee-interns', { state: { rowDatas: employee } });
            setVerifyInput('');
            break;
          case 'sales':
            navigate('/employee-sales', { state: { rowDatas: employee } });
            setVerifyInput('');
            break;
          default:
            setError('No employee data found.');
            setVerifyInput('');
        }
      } else {
        setError('No employee data found.');
        setVerifyInput('');
      }
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setError('Employee not found!');
        setVerifyInput('');
      } else {
        console.error('Error fetching employee data:', error.message);
        setError('Failed to fetch employee data. Please try again.');
        setVerifyInput('');
      }
    } finally {
      setLoading(false);
      // Reset captcha state for next verification
      setCaptchaVerified(false);
      setShowCaptcha(false);
    }
  };

  const handleInputChange = (e) => {
    let value = e.target.value;
    
    // Allow only letters (a-z, A-Z) and numbers (0-9)
    value = value.replace(/[^a-zA-Z0-9]/g, "");
    setVerifyInput(value);

    // Validation: Employee ID must start with "TPEID" and be exactly 11 characters
    if (!/^TPEID\d{6}$/.test(value)) {
      setError("Invalid format! Must start with 'TPEID' followed by 6 digits.");
    } else {
      setError(""); // Clear error if valid
    }
  };

  const handleCheckboxChange = (e) => {
    setShowCaptcha(e.target.checked);
    if (!e.target.checked) {
      setCaptchaVerified(false);
      setCaptchaError('');
    }
  };

  const clients = [
    {
      id: 1,
      name: 'Authenticity',
      description:
        'Verify the authenticity of employee credentials and background details.',
    },
    {
      id: 2,
      name: 'Security',
      description: 'Protect your organization from unauthorized individuals.',
    },
    {
      id: 3,
      name: 'Efficiency',
      description: 'Streamline the hiring and employee verification process.',
    },
  ];

  return (
    <div className="employee_reg_page">
      <Helmet>
        <title>Employee Verification | Trust & Security in Kerala | Trackpi</title>
        <meta
          name="description"
          content="Trackpi, the best business consultant in Kerala, explains why employee verification is essential for building trust and ensuring security. Verify employee authenticity using their ID today!"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.trackpi.in/employee-verification" />

        {/* Open Graph (OG) tags for social media sharing */}
        <meta property="og:title" content="Contact Trackpi | Business Consulting Firm in Kochi, Kerala" />
        <meta property="og:description" content="Get in touch with Trackpi for strategic consulting, risk management, and business growth services. We're here to help." />
        <meta property="og:url" content="https://www.trackpi.in/employee-verification" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div style={{ marginBottom: '-25px' }}>
        <Breadcrumbs />
      </div>
      <h1 className="hidden">Employee Verification </h1>
      
      <HeaderBanner 
        title="Employee Verification"
        description="Welcome to Trackpi's Employee Verification page. We are committed to maintaining the highest standards of integrity and trust. This page allows you to verify the employment status of our team members, ensuring transparency and reliability in all our business dealings."
        classname="bgFour"
        class123={'headerbannerCenterContentOther'}
      />
      <div className="px-[20px] sm:px-[30px] md:px-[40px] lg:px-[50px] xl:px-[65px] pb-[20px] sm:pb-[30px] md:pb-[40px] lg:pb-[50px] xl:pb-[65px]">
        <section className=" mb-14 w-100 ">
          <div className="lg:w-[75%] sm:w-[80%] w-[89%] bg-white shadow-lg mx-auto p-4 rounded-lg gap-[15px] md:gap-[30px] xl:gap-[50px] grid">
            <div className="font-bold text-[18px] sm:text-[25px] md:text-[30px] lg:text-[40px] xl:text-[50px] 2xl:text-[60px] text-[#FFC100] text-center">
              Employee Verification
            </div>
            <form
              onSubmit={handleSubmitVerify}
              className="grid gap-[15px] md:gap-[30px] xl:gap-[50px]"
            >
              <div style={{ fontWeight: '600' }}>
                <label
                  className="block mb-2 text-[14px] sm:text-[18px] md:text-[21px] lg:text-[25px] xl:text-[30px] text-dark"
                  htmlFor="employeeId"
                >
                  Employee ID
                </label>
                <input
                  type="text"
                  id="employeeId"
                  maxLength={11}
                  aria-label="Enter Employee ID"
                  value={verifyInput}
                  onChange={handleInputChange}
                  className={`px-[20px] font-normal text-[.625rem] rounded-md w-full employInput xl:h-[60px] lg:h-[52px] md:h-[45px] sm:h-[38px] h-[32px] text-[10px] sm:text-[14px] md:text-[18px] lg:text-[21px] xl:text-[24px] ${error ? "border-red-500" : "border-gray-300"}`}
                  placeholder="Enter Employee ID"
                  style={{
                    border: '.32px #0A0A0A80 solid',
                    outline: '.32px #0A0A0A80 solid',
                  }}
                />
                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
              </div>

              {/* Robot verification section */}
              <div className="flex items-center mb-2 mt-2">
                <input
                  id="robot-checkbox"
                  type="checkbox"
                  checked={showCaptcha || captchaVerified}
                  onChange={handleCheckboxChange}
                  disabled={captchaVerified}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="robot-checkbox" className="ml-2 text-sm font-medium text-gray-900">
                  I'm not a robot
                </label>
                {captchaVerified && (
                  <span className="ml-2 text-sm text-green-600 font-medium">✓ Verified</span>
                )}
              </div>

            
              {/* Captcha Row: only show when checked and not yet verified */}
              {showCaptcha && !captchaVerified && (
  <div className="captcha-section mt-2">
    
    {/* Inline: Captcha text, input box, and Verify button */}
    <div className="flex items-center gap-2 flex-wrap">
      
      {/* Captcha characters */}
      <div className="captcha-text" style={{
        fontFamily: 'monospace',
        fontSize: '18px',
        fontWeight: 'bold',
        letterSpacing: '1px',
        textAlign: 'center',
        background: 'rgba(180, 180, 180, 0.8)',
        padding: '4px 8px',
        borderRadius: '4px',
        width: '130px',
        color: '#333',
        userSelect: 'none',
        textShadow: '1px 1px 1px rgba(0,0,0,0.1)',
        border: '1px dashed rgba(0,0,0,0.2)'
      }}>
        {captcha.split('').map((char, index) => (
          <span key={index} style={{
            display: 'inline-block',
            transform: `rotate(${Math.random() * 8 - 4}deg)`,
            marginRight: '1px'
          }}>
            {char}
          </span>
        ))}
      </div>

      {/* Input field */}
      <input
        type="text"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="Enter text"
        className="p-1 border border-gray-300 rounded text-sm w-28"
      />

      {/* Verify Button */}
      <button
        type="button"
        onClick={handleCaptchaSubmit}
        className="ml-1 px-3 py-1 bg-gradient-to-r from-[#FFC100] to-[#FF9D00] text-white font-medium rounded-md text-xs"
        style={{ width: '100px' }}
      >
        Verify
      </button>
    </div>

    {/* Refresh Button moved below */}
    <button 
      type="button"
      onClick={refreshCaptcha}
      className="mt-2 text-xs text-gray-500 hover:underline"
    >
      ↻ Refresh
    </button>

    {/* Error message */}
    {captchaError && !captchaVerified && (
      <p className="text-red-500 text-xs w-full mt-1 text-center">{captchaError}</p>
    )}
  </div>
)}

              

              <div className="text-center">
                <button
                  type="submit"
                  disabled={loading || !captchaVerified}
                  className={`lg:w-[236px] md:w-[195px] sm:w-[157px] w-[118px] xl:h-[53px] lg:h-[47px] md:h-[41px] sm:h-[36px] h-[30px] transform hover:scale-105 rounded-md font-semibold text-[12px] sm:text-[15px] md:text-[18px] lg:text-[21px] xl:text-[24px] text-white ${captchaVerified ? 'bg-gradient-to-r from-[#FFC100] to-[#FF9D00]' : 'bg-gray-400'}`}
                >
                  {loading ? 'Verifying...' : 'Verify Employee'}
                </button>
              </div>
            </form>
          </div>
        </section>
        {loading && (
          <div className="flex justify-center items-center fixed inset-0 bg-opacity-50 bg-yellow-500 z-50">
            <div className="spinner"></div>
          </div>
        )}

        <section className="flex flex-col items-center gap-[15px] sm:gap-[20px] md:gap-[25px] lg:gap-[35px] xl:gap-[50px] 2xl:gap-[60px] w-full h-full">
          <div className="flex flex-col items-center gap-[10px] sm:gap-[13px] md:gap-[15px] lg:gap-[18px] xl:gap-[20px] 2xl:gap-[25px]">
            <div className="text-[18px] sm:text-[20px] md:text-[24px] lg:text-[32px] xl:text-[50px] 2xl:text-[60px] text-[#FFC100] fw-bolder text-center ">
              Why Verify Employees?
            </div>
            <div
              style={{ maxWidth: '1126px' }}
              className="font-normal md:font-semibold text-black text-[12px] sm:text-[15px] md:text-[18px] lg:text-[21px] xl:text-[24px] 2xl:text-[30px] px-3 justify_para"
            >
              Ensuring that employee information is accurate helps maintain a
              trustworthy workplace environment and reduces the risk of
              fraudulent activities.
            </div>
          </div>
          <div className=" flex flex-wrap gap-2.5 sm:gap-5 lg:gap-10 justify-center lg:justify-between">
            {clients.map(card => (
              <div
                key={card.id}
                className=" bg-gradient-to-r from-[#FFD152] via-[#FFC100] to-[#FFD152] sm:w-[calc(50%-20px)] lg:w-[calc(30%)] text-center rounded md:w-[410px] w-[280px] py-[24px] px-[18px] sm:px-[21px] sm:py-[28px] md:px-[24px] md:py-[32px] lg:px-[27px] lg:py-[36px] xl:px-[30px] xl:py-[40px] 2xl:px-[33px] 2xl:py-[45px] grid lg:gap-[20px] md:gap-[15px] gap-[10px] "
              >
                <h3 className="font-bold text-[16px] sm:text-[18px] md:text-[22px] lg:text-[26px] xl:text-[28px] 2xl:text-[30px]">
                  {card.name}
                </h3>
                <p className="font-medium text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] 2xl:text-[22px] ">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <ConnectButtons />
    </div>
  );
}

export default EmployeeVerification;