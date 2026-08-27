import { useEffect, useState } from "react";
import "./App.css";
import logo from "./assets/logo.png";
import img from "./assets/img.png";
import img1 from "./assets/img1.png";
import img2 from "./assets/img2.png";
import img3 from "./assets/img3.png";
import img4 from "./assets/img4.png";
import img5 from "./assets/img5.png";
import img7 from "./assets/img7.png";
import img8 from "./assets/img8.png";
import img9 from "./assets/img9.png";
import img10 from "./assets/img10.png";
import img11 from "./assets/img11.png";
import img12 from "./assets/img12.png";
import img13 from "./assets/img13.png";
import axios from "axios";

function App() {
  const API = "https://dummyjson.com/recipes?limit=6";
  const API_Products = "https://dummyjson.com/products?limit=3";
  const [pro, setPro] = useState([]);
  const [pros, setPros] = useState([]);
  const [count, setCount] = useState(1);
  const [counts, setCounts] = useState(1);
  const [countss, setCountss] = useState(1);
  async function getPro() {
    await axios.get(API).then((res) => setPro(res.data.recipes));
  }

  async function getPros() {
    await axios.get(API_Products).then((res) => setPros(res.data.products));
  }
  const [dark, setDark] = useState(false);
  const [Open, setOpen] = useState(true);

  useEffect(() => {
    getPro();
  }, []);

  useEffect(() => {
    getPros();
  }, []);

  return (
    <div>
      <div
        style={{
          background: dark ? "black" : "",
          color: dark ? "white" : "",
        }}
      >
        <header className="flex items-center justify-between  w-full  ">
          <nav className="flex items-center justify-between px-[32px] py-[20px]  w-full ">
            <div className="flex items-center gap-[8px]">
              <img src={logo} alt="" />
              <div className="flex items-center gap-[8px]">
                <h1
                  style={{ color: dark ? "white" : "" }}
                  className="font-bold text-[24px] text-[#11142D]"
                >
                  Dazzie
                </h1>

                <button
                  onClick={() => setOpen(!Open)}
                  className="ml-2 p-1 border-2 border-[#E1E1E1]"
                >
                  {Open ? "🔴" : "🟢"}
                </button>
              </div>
            </div>

            <div className="main flex items-center justify-between px-[32px] gap-[10px] ">
              <div className="flex items-center justify-center text-center ">
                <button
                  className="flex items-center rounded-2xl w-[50px] text-[20px] "
                  onClick={() => setDark(!dark)}
                >
                  (●'◡'●)
                </button>
              </div>
              <div className="mns flex items-center justify-between gap-[11px] ">
                <img src={img} alt="" />
                <div className="flex items-center  gap-[9px] ">
                  <img src={img1} alt="" />
                  <div className="flex flex-col">
                    <h1
                      style={{ color: dark ? "white" : "" }}
                      className="font-bold  text-[16px] text-[#11142D]"
                    >
                      Sumanto
                    </h1>
                    <span className="font-normal  text-[12px] leading-[120%] tracking-[1%] text-[#9A9AB0]">
                      Cashier
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </header>
        <div className="flex flex-1 items-start">
          <div
            style={{ background: dark ? "black" : "" }}
            className={`icons flex flex-col  border-1  border-[#E1E1E1] border-solid gap-[12px]   ${Open ? "w-[240px]" : "w-[80px]"}`}
          >
            <div className="flex flex-col gap-[60px] py-[44px] px-[20px] ">
              <div
                className={`flex items-center gap-[12px] w-full ${Open ? "justify-start px-[12px]" : "justify-center"}`}
              >
                <div
                  tabIndex={0}
                  className="icon flex items-center justify-center w-[40px] h-[40px] rounded-[8px] cursor-pointer"
                >
                  <img src={img2} alt="" />
                </div>
                {Open && (
                  <h1
                    style={{ color: dark ? "white" : "" }}
                    className="font-normal text-[14px]  tracking-[0.46%] leading-[20px] text-[#110D0A]"
                  >
                    Dashboart
                  </h1>
                )}
              </div>
              <div
                className={`flex items-center gap-[12px] w-full ${Open ? "justify-start px-[12px]" : "justify-center"}`}
              >
                <div
                  tabIndex={0}
                  className="icon flex items-center justify-center w-[40px] h-[40px] rounded-[8px] cursor-pointer"
                >
                  <img src={img3} alt="" />
                </div>
                {Open && (
                  <h1
                    style={{ color: dark ? "white" : "" }}
                    className="font-normal text-[14px]  tracking-[0.46%] leading-[20px] text-[#110D0A]"
                  >
                    Payment
                  </h1>
                )}
              </div>
              <div
                className={`flex items-center gap-[12px] w-full ${Open ? "justify-start px-[12px]" : "justify-center"}`}
              >
                <div
                  tabIndex={0}
                  className="icon flex items-center justify-center w-[40px] h-[40px] rounded-[8px] cursor-pointer"
                >
                  <img src={img4} alt="" />
                </div>
                {Open && (
                  <h1
                    style={{ color: dark ? "white" : "" }}
                    className="font-normal text-[14px]  tracking-[0.46%] leading-[20px] text-[#110D0A]"
                  >
                    Manage Table
                  </h1>
                )}
              </div>
              <div
                className={`flex items-center gap-[12px] w-full ${Open ? "justify-start px-[12px]" : "justify-center"}`}
              >
                <div
                  tabIndex={0}
                  className="icon flex items-center justify-center w-[40px] h-[40px] rounded-[8px] cursor-pointer"
                >
                  <img src={img5} alt="" />
                </div>
                {Open && (
                  <h1
                    style={{ color: dark ? "white" : "" }}
                    className="font-normal text-[14px]  tracking-[0.46%] leading-[20px] text-[#110D0A]"
                  >
                    Menus
                  </h1>
                )}
              </div>
              <div
                className={`flex items-center gap-[12px] w-full ${Open ? "justify-start px-[12px]" : "justify-center"}`}
              >
                <div
                  tabIndex={0}
                  className="icon flex items-center justify-center w-[40px] h-[40px] rounded-[8px] cursor-pointer"
                >
                  <img src={img7} alt="" />
                </div>
                {Open && (
                  <h1
                    style={{ color: dark ? "white" : "" }}
                    className="font-normal text-[14px]  tracking-[0.46%] leading-[20px] text-[#110D0A]"
                  >
                    Customer
                  </h1>
                )}
              </div>
              <div
                className={`flex items-center gap-[12px] w-full ${Open ? "justify-start px-[12px]" : "justify-center"}`}
              >
                <div
                  tabIndex={0}
                  className="icon flex items-center justify-center w-[40px] h-[40px] rounded-[8px] cursor-pointer"
                >
                  <img src={img8} alt="" />
                </div>
                {Open && (
                  <h1
                    style={{ color: dark ? "white" : "" }}
                    className="font-normal text-[14px]  tracking-[0.46%] leading-[20px] text-[#110D0A]"
                  >
                    Analytics
                  </h1>
                )}
              </div>
            </div>
            <div className="flex items-center mt-[872px] px-[1px] ">
              <img src={img9} alt="" />
            </div>
          </div>

          <div
            style={{ background: dark ? "black" : "" }}
            className="main px-[32px] py-[40px] flex h-[218vh]   items-start w-full   justify-between bg-[#F7F7FC]"
          >
            <div
              style={{
                background: dark ? "#181818" : "",
                color: dark ? "white" : "",
              }}
              className="mains flex-col w-[832px]   rounded-[8px] h-[1500px]    flex items-center    bg-[#FFFFFF]"
            >
              <div className="flex items-center flex-col  py-[24px] gap-[32px]">
                <input
                  style={{
                    background: dark ? "#262626" : "",
                    color: dark ? "white" : "",
                  }}
                  className="w-[801px] h-[50px] pt-[8px] rounded-[8px] pt-[16px] pb-[8px] pl-[16px] gap-[10px] bg-[#F7F7FC] font-normal text-[14px] text-[#9A9AB0] "
                  placeholder="Search Here..."
                  type="text"
                />

                <div className="flex items-center gap-[64px] -mx-[60px] px-[1px] border-b-3 border-[#DBD7F4]  ">
                  <h1
                    style={{ color: dark ? "white" : "" }}
                    className="border-b-3 border-[#5541D7] -mb-[1px] font-bold text-[16px]  text-[#11142D] pr-11  px-10 py-3"
                  >
                    All
                  </h1>
                  <h1 className="font-bold text-[16px] text-[#92929D]  px-8 py-3">
                    Food
                  </h1>
                  <h1 className="font-bold text-[16px] text-[#92929D]  px-8 py-3">
                    Drinks
                  </h1>
                  <h1 className="font-bold text-[16px] text-[#92929D]  px-8 py-3">
                    Snack
                  </h1>
                  <h1 className="font-bold text-[16px] text-[#92929D]  px-8 py-3">
                    Packages
                  </h1>
                </div>

                <div className="flex items-start flex-col gap-[32px] py-[40px] px-[40px]">
                  <div>
                    <h1
                      style={{ color: dark ? "white" : "" }}
                      className=" font-bold  py-[24px]  text-[24px] text-[#11142D]"
                    >
                      Food
                    </h1>
                    <div
                      className="gap-x-4 gap-y-10"
                      style={{
                        width: "100%",
                        display: "grid",
                        alignItems: "center",
                        gridTemplateColumns: "repeat(3, 250px)",
                      }}
                    >
                      {pro.map((item) => (
                        <div
                          style={{
                            border: "1px solid #DBD7F4",
                            borderRadius: "8px",
                            height: "auto",
                            background: dark ? "#1f1f1f" : "",
                          }}
                          key={item.id}
                        >
                          <img
                            style={{
                              backgroundColor: "#E2E2EA",
                              borderRadius: "8px",
                            }}
                            src={item.image}
                            alt=""
                          />
                          <div
                            style={{
                              display: "flex",
                              gap: "10px",
                              padding: "16px 16px",
                              alignItems: "start",
                              justifyContent: "space-between",
                              flexDirection: "column",
                            }}
                          >
                            <h1
                              style={{
                                fontWeight: "700",
                                fontSize: "14px",
                                lineHeight: "120%",
                                letterSpacing: "0.5%",
                                color: dark ? "white" : "#11142D",
                              }}
                            >
                              {item.name}
                            </h1>
                            <span
                              style={{
                                fontWeight: "700",
                                fontSize: "16px",
                                letterSpacing: "0.5%",
                                lineHeight: "120%",
                                color: "#42BDA1",
                              }}
                            >
                              {item.caloriesPerServing}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h1
                      style={{ color: dark ? "white" : "" }}
                      className=" font-bold py-[24px]   text-[24px] text-[#11142D]"
                    >
                      Drinks
                    </h1>
                    <div
                      style={{
                        width: "100%",
                        display: "grid",
                        alignItems: "center",
                        gridTemplateColumns: "repeat(3, 250px)",
                        gap: "16px",
                      }}
                    >
                      {pros.map((items) => (
                        <div
                          style={{
                            border: "1px solid #DBD7F4",
                            borderRadius: "8px",
                            height: "320px",
                            padding: "16px 16px",
                            background: dark ? "#1f1f1f" : "",
                          }}
                          key={items.id}
                        >
                          <img
                            style={{
                              backgroundColor: "#E2E2EA",
                              borderRadius: "8px",
                              overflow: "hidden",
                            }}
                            src={items.images}
                            alt=""
                          />
                          <div
                            className="p-4"
                            style={{
                              display: "flex",
                              gap: "10px",

                              alignItems: "start",
                              justifyContent: "space-between",
                              flexDirection: "column",
                            }}
                          >
                            <h1
                              style={{
                                fontWeight: "700",
                                fontSize: "12px",
                                lineHeight: "120%",
                                letterSpacing: "0.5%",
                                color: dark ? "white" : "#11142D",
                              }}
                            >
                              {items.title}
                            </h1>
                            <span
                              style={{
                                fontWeight: "700",
                                fontSize: "16px",
                                letterSpacing: "0.5%",
                                lineHeight: "120%",
                                color: "#42BDA1",
                              }}
                            >
                              {items.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="right flex flex-col gap-[24px] px-[16px]  w-[400px]   ">
              <div
                style={{
                  background: dark ? "#181818" : "",
                  color: dark ? "white" : "",
                }}
                className="bg-[#FFFFFF] p-[17px] py-[24px] rounded-[8px] flex w-full flex-col gap-[24px] "
              >
                <div className="flex items-center justify-between gap-[99px] border-b border-[#E2E2EA] pb-[12px]  ">
                  <h1
                    style={{ color: dark ? "white" : "" }}
                    className="font-bold text-[15px] text-[#11142D] tracking-[0.5%]"
                  >
                    Current Order
                  </h1>
                  <div className="flex items-center justify-between gap-[32px]">
                    <h1 className="font-bold text-[16px] tracking-[0.5%] text-[#F04461]">
                      Clear All
                    </h1>
                    <img src={img10} alt="" />
                  </div>
                </div>

                <div className="count flex items-center justify-between flex-col gap-[24px] py-[20px] ">
                  <div className="counts flex items-center justify-between gap-[25px] ">
                    <img src={img11} alt="" />
                    <div className="flex flex-col gap-[8px]">
                      <h1
                        style={{ color: dark ? "white" : "" }}
                        className="font-bold text-[14px] text-[#11142D] leading-[120%] tracking-[0.5%]"
                      >
                        Soba - Buckwheat Noodles
                      </h1>
                      <span className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#42BDA1]">
                        ${22 * count}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-[16px]">
                      <button
                        className="w-[24px] h-[24px] rounded-[2px] bg-[#5541D7] w-[10.67px] h-[1.33px] left-[2.67px] top-[7.33px] text-[#FFFFFF] "
                        onClick={() => setCount(count - 1)}
                      >
                        -
                      </button>
                      <h1
                        style={{ color: dark ? "white" : "" }}
                        className="font-bold text-[14px] leading-[130%] tracking-[1%] text-[#333333]"
                      >
                        {count}
                      </h1>
                      <button
                        className="w-[24px] h-[24px] rounded-[2px] bg-[#5541D7] w-[10.67px] h-[1.33px] left-[2.67px] top-[7.33px] text-[#FFFFFF] "
                        onClick={() => setCount(count + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="counts flex items-center justify-between gap-[25px] ">
                    <img src={img11} alt="" />
                    <div className="flex flex-col gap-[8px]">
                      <h1
                        style={{ color: dark ? "white" : "" }}
                        className="font-bold text-[14px] text-[#11142D] leading-[120%] tracking-[0.5%]"
                      >
                        Soba - Buckwheat Noodles
                      </h1>
                      <span className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#42BDA1]">
                        ${22 * counts}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-[16px]">
                      <button
                        className="w-[24px] h-[24px] rounded-[2px] bg-[#5541D7] w-[10.67px] h-[1.33px] left-[2.67px] top-[7.33px] text-[#FFFFFF] "
                        onClick={() => setCounts(counts - 1)}
                      >
                        -
                      </button>
                      <h1
                        style={{ color: dark ? "white" : "" }}
                        className="font-bold text-[14px] leading-[130%] tracking-[1%] text-[#333333]"
                      >
                        {counts}
                      </h1>
                      <button
                        className="w-[24px] h-[24px] rounded-[2px] bg-[#5541D7] w-[10.67px] h-[1.33px] left-[2.67px] top-[7.33px] text-[#FFFFFF] "
                        onClick={() => setCounts(counts + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="counts flex items-center justify-between gap-[25px] ">
                    <img src={img11} alt="" />
                    <div className="flex flex-col gap-[8px]">
                      <h1
                        style={{ color: dark ? "white" : "" }}
                        className="font-bold text-[14px] text-[#11142D] leading-[120%] tracking-[0.5%]"
                      >
                        Soba - Buckwheat Noodles
                      </h1>
                      <span className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#42BDA1]">
                        ${22 * countss}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-[16px]">
                      <button
                        className="w-[24px] h-[24px] rounded-[2px] bg-[#5541D7] w-[10.67px] h-[1.33px] left-[2.67px] top-[7.33px] text-[#FFFFFF] "
                        onClick={() => setCountss(countss - 1)}
                      >
                        -
                      </button>
                      <h1
                        style={{ color: dark ? "white" : "" }}
                        className="font-bold text-[14px] leading-[130%] tracking-[1%] text-[#333333]"
                      >
                        {countss}
                      </h1>
                      <button
                        className="w-[24px] h-[24px] rounded-[2px] bg-[#5541D7] w-[10.67px] h-[1.33px] left-[2.67px] top-[7.33px] text-[#FFFFFF] "
                        onClick={() => setCountss(countss + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div
                style={{
                  background: dark ? "#181818" : "",
                  color: dark ? "white" : "",
                }}
                className=" inpt bg-[#FFFFFF] gap-[24px] w-[370px] h-[131px] flex-col flex items-start  rounded-[8px] py-[16px] px-[19px] "
              >
                <h1
                  style={{ color: dark ? "white" : "" }}
                  className=" text-left w-full pl-[1px] font-bold text-[16px] leading-[120%]  tracking-[0.5%] text-[#11142D] "
                >
                  Select available promo to apply
                </h1>
                <div className="relative w-[368px]">
                  <input
                    style={{
                      background: dark ? "#262626" : "",
                      color: dark ? "white" : "",
                    }}
                    className="w-[340px] h-[40px]  rounded-[8px] border-2 pt-[8px] pr-[24px] placeholder:text-[#5541D7] pb-[8px] pl-[22px] font-bold text-[16px] leading-[120%] tracking-[0.5%]  border-[#5541D7]"
                    placeholder="20% Off Entire Order"
                    type="text"
                  />
                  <img
                    className="absolute right-[49px] top-1/5"
                    src={img12}
                    alt=""
                  />
                </div>
              </div>
              <div
                style={{
                  background: dark ? "#181818" : "",
                  color: dark ? "white" : "",
                }}
                className="flex items-center flex-col justify-center bg-[#FFFFFF] w-[370px] h-[206px] rounded-[8px]"
              >
                <div className="flex items-stretch justify-between w-full flex-col gap-[16px]  px-[16px] py-[24px] border-b border-[#E2E2EA] pb-[24px] ">
                  <div className="flex items-start justify-between">
                    <h1 className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#92929D] ">
                      Sub Total
                    </h1>
                    <span
                      style={{ color: dark ? "white" : "" }}
                      className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#11142D]"
                    >
                      $88
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <h1 className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#92929D] ">
                      Tax Total
                    </h1>
                    <span
                      style={{ color: dark ? "white" : "" }}
                      className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#11142D]"
                    >
                      $4
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <h1 className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#92929D] ">
                      Discount
                    </h1>
                    <span
                      style={{ color: dark ? "white" : "" }}
                      className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#11142D]"
                    >
                      - 20%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-[16px] w-full px-[16px]">
                  <h1 className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#92929D]">
                    Total
                  </h1>
                  <span
                    style={{ color: dark ? "white" : "" }}
                    className="font-bold text-[24px] leading-[120%] tracking-[0.5%] text-[#11142D]"
                  >
                    $32
                  </span>
                </div>
              </div>
              <div
                style={{
                  background: dark ? "#181818" : "",
                  color: dark ? "white" : "",
                }}
                className="oxiri flex items-start flex-col py-[32px]  w-[370px] h-[224px] bg-[#FFFFFF] gap-[16px] px-[16px]"
              >
                <div className="flex w-full items-center justify-between ">
                  <h1
                    style={{ color: dark ? "white" : "" }}
                    className="font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#11142D]"
                  >
                    Payment Mode
                  </h1>
                  <img src={img13} alt="" />
                </div>
                <div className=" grid grid-cols-3  gap-[9px]">
                  <button className="w-[87px] h-[40px] rounded-[8px] border-2 flex-1 font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#5541D7] border-[#DBD7F4] text-center ">
                    Cash
                  </button>
                  <button className="w-[87px] h-[40px] rounded-[8px] border-2 flex-1 font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#5541D7]  border-[#DBD7F4] text-center ">
                    Card
                  </button>
                  <button className="w-[115px] h-[40px] rounded-[8px] border-2 flex-1 font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#5541D7]">
                    E-Wallet
                  </button>
                </div>
                <button className="w-[340px] h-[50px] rounded-[8px] pt-[14px] pr-[24px] pb-[14px] pl-[24px] bg-[#5541D7] font-bold text-[16px] leading-[120%] tracking-[0.5%] text-[#FFFFFF] ">
                  Pay Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
