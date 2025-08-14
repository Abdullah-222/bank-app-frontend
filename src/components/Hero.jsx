import React from "react";
import styles from "../style";
import { discount, robot } from "../assets";
import GetStarted from './GetStarted'

const Hero = () => {
  return (
    <section
      id="home"
      className={`flex md:flex-row flex-col ${styles.paddingY}`}
    >
      <div
        className={`flex-1 ${styles.flexStart} flex-col xl:p-0 sm:px-16 px-6`}
      >
        <div className="flex flex-row items-center py-[6px] px-4 bg-discount-gradient rounded-[10px] mb-2">
          <img src={discount} alt="discount" className="h-8 w-8" />
          <p className={`${styles.paragraph} ml-2`}>
            <span className="text-white">20%</span> Discount For{" "}
            <span className="text-white">1 Month</span> Account
          </p>
        </div>
        <div className="flex flex-row justify-between w-full items-center">
          <h1 className="font-poppins flex-1 font-semibold ss:text-[72px] text-[52px] text-white ss:leading-[100px] leading-[75px]">
            The Next <br className="sm:block hidden" />{" "}
            <span className="text-gradient">Generation</span> 
          </h1>
          <div className="ss:flex hidden md:mr-4 mr-0 ">
            <GetStarted/>
          </div>
        </div>
        <h1 className="font-poppins font-semibold ss:text-[68px] text-[52px] text-white ss:leading-[100px] leading-[75px]">
          Payment Method
        </h1>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>Our team of experts uses a methodology to identify the credit cards most likely to fit your needs.We examine annual percentage rates , annual fee.</p>
      </div>
      <div className={`flex-1 ${styles.flexCenter} md:my-0 my-10 relative`}>
        <img src={robot} alt="robot" className=" w-full h-full relative z-[5]" />
        <div className=" absolute z-[0] h-[35%] w-[40%] pink__gradient top-0"></div>
        <div className=" absolute z-[1] h-[80%] w-[80%] white__gradient bottom-40 rounded-full"></div>
        <div className=" absolute z-[0] h-[50%] w-[50%] blue__gradient right-20 bottom-20"></div>

      </div>
      <div className={`ss:hidden ${styles.flexCenter}`}>
        <GetStarted/>
      </div>
    </section>
  );
};

export default Hero;
