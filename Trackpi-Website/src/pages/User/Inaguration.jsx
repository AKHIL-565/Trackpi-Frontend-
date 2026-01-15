import "../../CSS/User/inaguration.css";
import img1 from "/assets/svg/inagurationImg.svg";
import buttonImg from "/assets/svg/inaguratiobutton.svg";
import img3 from "/assets/svg/inagurationimgs.svg";
import logo from "/assets/images/tpl.png";
import img2 from "/assets/images/shajahan.jpeg";
import { NavLink } from "react-router-dom";

function Inaguration() {
    return (
        <>
            <div className="h-screen flex items-center justify-center">
                <div className="inagurationMain">
                    <div className="inagurationSecond  flex w-full ">
                        <div className="w-1/2  flex flex-col items-center justify-around firstDivIng">
                            <div className="w-full  2xl:pt-[40px] 2xl:ps-[40px] pt-[20px] ps-[20px]">
                                <img className="2xl:w-[140px] xl:w-[120px] lg:w-[100px] w-[80px] " src={logo} alt="" />
                            </div>
                            <div className="grid w-full ms-[40px]  font-semibold">
                                <div className="k2d  text-left  xl:text-[80px] 2xl:text-[95px] lg:text-[55px] text-[40px]">GRAND</div>
                                <div className="k2d  text-center  xl:text-[75px]  lg:text-[55px] text-[40px] 2xl:text-[95px]">
                                    LAUNCHING
                                </div>
                                <div className="text-left text-right  xl:text-[70px]  lg:text-[55px] text-[40px] 2xl:text-[90px] corinthia">
                                    Ceremony
                                </div>
                            </div>
                            <div className="flex xl:gap-[30px] lg:gap-[20px] gap-[15px] ms-[40px] 2xl:ms-[75px] w-full mb-[30px]">
                                <div>
                                    <img
                                        className="2xl:w-[250px]  xl:w-[210px]  w-[210px] lg:aspect-[20/25] lg:aspect-[20/26] inagurationPerson "
                                        src={img2}
                                        alt=""
                                    />
                                </div>
                                <div className="grid lg:gap-[10px] w-full ">
                                    <div className="grid lg:gap-[10px] gap-[5px]">
                                        <div className="xl:text-[44px] lg:text-[36px] 2xl:text-[46px] text-[24px] font-semibold lateef">
                                            Dr. Shajahan Aboobacker
                                        </div>
                                        <div className="interFont font-medium xl:text-[24px] lg:text-[18px] 2xl:text-[26px] text-[16px]">
                                            Business Coach & <br />
                                            Corporate Consultant
                                        </div>
                                    </div>

                                    <NavLink
                                        to={"/"}
                                        className="xl:text-[24px] lg:text-[20px] text-[16px] 2xl:text-[26px] interFont font-bold xl:max-w-[304px] lg:max-w-[260px] max-w-[180px] md:h-[35px] lg:h-[56px] xl:h-[64px]  2xl:h-[66px] bg-gradient-to-r from-[#FEDC3F] via-[#FE8900] to-[#FE8900] rounded-[37px] text-white flex items-center justify-center gap-[10px]"
                                    >
                                        <div>Launch</div> <img className="md:w-[30px]" src={buttonImg} alt="" />
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                        <div className="w-1/2 py-[30px] flex flex-col items-center justify-around secondDivIng">
                            <div className="grid  gap-1 text-center ">
                                <div className="2xl:text-[45px] xl:text-[35px] lg:text-[28px] text-[24px] montserrat font-bold ">
                                    Welcome to <span className="text-white">Trackpi</span>
                                </div>
                                <div className="2xl:text-[30px] xl:text-[24px] lg:text-[20px] text-[18px]  righteous">
                                    Your Strategic Growth Partner
                                </div>
                            </div>
                            <div className="xl:my-[-100px] lg:my-[-100px] md:my-[-35px]">
                                <img className="object-contain lg:w-[90%] w-[75%] aspect-[1/1] mx-auto" src={img1} alt="" />
                            </div>
                            <div className="grid lg-[15px] gap-[5px] text-center">
                                <div className="2xl:text-[36px] font-semibold xl:text-[32px] lg:text-[24px] text-[20px] enriqueta">www.trackpi.in</div>
                                <div className="2xl:text-[26px] xl:text-[22px] lg:text-[18px] md:text-[14px] encodeSans">
                                    Best Business Consulting <br /> Firm in Kerala
                                </div>
                                <div className="2xl:text-[26px]  xl:text-[22px] lg:text-[18px] md:text-[14px] encodeSans">
                                    “People’s Interest, Our Interest”
                                </div>
                            </div>
                        </div>
                        <div className="  grid items-center justify-center items-center thirdDivIng w-full">
                            <div className="w-full flex  ps-[20px]">
                              <div className="w-1/4">
                                <img className=" w-[93px]  " src={logo} alt="" />
                              </div>
                                <div className="flex-flex-col w-3/4 gap-1 text-center ">
                                    <div className=" text-[28px] montserrat font-bold ">
                                        Welcome to <span className="text-white">Trackpi</span>
                                    </div>
                                    <div className=" text-[20px]  righteous">Your Strategic Growth Partner</div>
                                </div>
                            </div>
                            <div className="grid lg:w-full w-[80%] max-w-[547px] font-semibold ">
                                <div className="k2d  text-left  text-[55px]">GRAND</div>
                                <div className="k2d  text-center  text-[55px] ">LAUNCHING</div>
                                <div className="text-left text-right font-bold text-[55px] corinthia">Ceremony</div>
                            </div>
                            <div className="flex w-full flex-row-reverse">
                              <div className="w-1/2 flex justify-start items-center">
                                <img src={img1} className="w-[100%] max-w-[281px] " alt="" />
                                </div>
                                <div className="flex flex-col items-center justify-center gap-[8px] text-center  w-1/2">
                                    <div className=" text-[22px] font-semibold enriqueta">www.trackpi.in</div>
                                    <div className=" text-[15px] encodeSans">
                                        Best Business Consulting <br /> Firm in Kerala
                                    </div>
                                    <div className=" text-[15px] encodeSans">“People’s Interest, Our Interest”</div>
                                </div>
                            </div>
                            <div className="flex gap-[23px] ms-[60px] w-[full] mb-[30px] justify-center">
                                <div>
                                    <img className="  w-[210px] aspect-[170/222] inagurationPerson " src={img2} alt="" />
                                </div>
                                <div className="grid gap-[7px]  w-[412px]">
                                    <div className="grid gap-[7px]">
                                        <div className="text-[35px] font-semibold lateef">Dr. Shajahan Aboobacker</div>
                                        <div className="interFont font-medium text-[20px]">
                                            Business Coach & <br />
                                            Corporate Consultant
                                        </div>
                                    </div>

                                    <NavLink
                                        to={"/"}
                                        className="text-[18px] interFont font-bold  max-w-[230px] h-[56px] xl:h-[64px] bg-gradient-to-r from-[#FEDC3F] via-[#FE8900] to-[#FE8900] rounded-[37px] text-white flex items-center justify-center gap-[10px]"
                                    >
                                        <div>Launch</div> <img className="w-[42px] h-[26px]" src={buttonImg} alt="" />
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="inagurationImgOne">
                    <img src={img3} alt="" />
                </div>
            </div>
        </>
    );
}

export default Inaguration;
