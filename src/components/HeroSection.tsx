import lionLogo from "../assets/leo/lion.svg";
import InfiniteLogosScroll from "./InfiniteLogosScroll";
import RotatingTextVideo from "./RotatingVideo";
import { motion, AnimatePresence } from "framer-motion";

const HeroSection = () => {
  return (
    <div className="flex flex-col lg:absolute top-0 left-0 w-full h-full justify-center">
      <div className=" flex flex-col lg:flex-row justify-between items-center lg:h-[85%] lg:px-30 pt-15 mb-10 lg:mb-0">
        <div className=" w-full lg:w-1/2 flex items-center justify-center mb-15 lg:mb-0">
          <img src={lionLogo} alt="logo" className=" h-80 w-80" />
        </div>
        <AnimatePresence>
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              type: "tween",
              duration: 0.8,
            }}
            className=" w-full lg:w-1/2 flex flex-col items-center justify-center px-4 "
          >
            <div className=" text-[60px] md:text-[75px] lg:text-[90px] -space-y-6 font-bold lg:-space-y-12 lg:w-full">
              <h1>Design</h1>
              <h1>Transform</h1>
              <h1>Accelerate</h1>
            </div>
            <div className=" mt-4 lg:w-full text-xl font-semibold">
              <p>Redefining user experiences through</p>
              <p>Behavioural Science & AI</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className=" flex flex-col lg:flex-row px-2 lg:px-17 py-3 lg:h-[15%]">
        <div className=" w-full lg:w-[25%] flex lg:items-center lg:justify-center text-md font-sans ">
          Your trusted UI UX design agency.
        </div>
        <div className=" w-full lg:w-[75%]">
          <InfiniteLogosScroll />
        </div>
      </div>
      {/* lion video */}
      <RotatingTextVideo />
    </div>
  );
};

export default HeroSection;
