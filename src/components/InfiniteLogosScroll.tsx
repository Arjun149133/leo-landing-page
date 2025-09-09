import React from "react";
import logoOne from "../assets/leo/logo-l-1.svg";
import logoTwo from "../assets/leo/logo-l-2.svg";
import logoThree from "../assets/leo/logo-l-3.svg";
import logoFour from "../assets/leo/logo-l-4.svg";
import logoFive from "../assets/leo/logo-l-5.svg";
import logoSix from "../assets/leo/logo-l-6.svg";
import logoSeven from "../assets/leo/logo-l-7.svg";
import logoNine from "../assets/leo/logo-l-9.svg";
import logoEleven from "../assets/leo/logo-l-11.svg";
import logoTwelve from "../assets/leo/logo-l-12.svg";
import logoFourteen from "../assets/leo/logo-l-14.svg";
import logoFifteen from "../assets/leo/logo-l-15.svg";
import logoSixteen from "../assets/leo/logo-l-16.svg";
import { motion } from "framer-motion";

const logos: Array<{ src: any; alt: string }> = [
  { src: logoOne, alt: "Logo 1" },
  { src: logoTwo, alt: "Logo 2" },
  { src: logoThree, alt: "Logo 3" },
  { src: logoFour, alt: "Logo 4" },
  { src: logoFive, alt: "Logo 5" },
  { src: logoSix, alt: "Logo 6" },
  { src: logoSeven, alt: "Logo 7" },
  { src: logoNine, alt: "Logo 9" },
  { src: logoEleven, alt: "Logo 11" },
  { src: logoTwelve, alt: "Logo 12" },
  { src: logoFourteen, alt: "Logo 14" },
  { src: logoFifteen, alt: "Logo 15" },
  { src: logoSixteen, alt: "Logo 16" },
];

const InfiniteLogosScroll = () => {
  return (
    <div className=" container p-5 px-2">
      <div className="flex relative overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-10 before:bg-gradient-to-r border-l-1 border-black before:to-transparent before:content-[''] after:absolute after:right-0 after:top-0 after:h-full after:w-10 after:bg-gradient-to-l after:to-transparent after:content-['']">
        <motion.div
          transition={{
            duration: 50,
            ease: "linear",
            repeat: Infinity,
          }}
          initial={{ translateX: 0 }}
          animate={{ translateX: "-50%" }}
          className="flex flex-none gap-16 pr-16"
        >
          {[...new Array(2)].fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {logos.map(({ src, alt }) => (
                <img
                  key={alt}
                  src={src}
                  alt={alt}
                  className="h-8 w-auto flex-none"
                />
              ))}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default InfiniteLogosScroll;
