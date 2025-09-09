import { motion } from "framer-motion";
import lionVideo from "../assets/leo/avatar-leo.mp4";

const RotatingTextVideo = () => {
  return (
    <div className="absolute hidden bottom-8 right-10 w-36 h-36 lg:flex items-center justify-center">
      {/* Rotating text with Framer Motion */}
      <motion.div
        className="absolute w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <path
              id="circlePath"
              d="
                M 100,100
                m -85,0
                a 85,85 0 1,1 170,0
                a 85,85 0 1,1 -170,0
              "
            />
          </defs>
          <text
            fill="black"
            fontSize="21"
            fontWeight="300"
            letterSpacing={"3"}
            style={{
              letterSpacing: "5px", // Works better here
            }}
          >
            <textPath href="#circlePath" startOffset="0%">
              contact - contact - contact - contact -
            </textPath>
          </text>
        </svg>
      </motion.div>

      {/* Circular video centered inside the rotating text */}
      <video
        src={lionVideo}
        loop
        muted
        autoPlay
        className="w-24 h-24 rounded-full object-cover z-10"
      />
    </div>
  );
};

export default RotatingTextVideo;
