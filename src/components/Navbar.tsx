import logo from "../assets/leo/logo-light.svg";
import darkArrow from "../assets/leo/darkArrow.svg";
import { Button } from "./ui/button";
import { GoDotFill } from "react-icons/go";
import { LuSunDim } from "react-icons/lu";
import { IoReorderThreeOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navigation = [
  { name: "Work", href: "#", dropDown: false },
  { name: "Services", href: "#", dropDown: true },
  { name: "Clients", href: "#", dropDown: false },
  { name: "About", href: "#", dropDown: true },
  { name: "Knowledge", href: "#", dropDown: false },
];

const Navbar = () => {
  const [show, setShow] = useState(false);
  const [showArrow, setShowArrow] = useState(false);
  const [showIcon, setShowIcon] = useState(false);

  useEffect(() => {
    const timeout1 = setTimeout(() => setShow(true), 1000);
    const timeout11 = setTimeout(() => setShowArrow(true), 1250);
    const timeout = setTimeout(() => setShowIcon(true), 500);

    const timeout2 = setTimeout(() => setShow(false), 4500);
    const timeout22 = setTimeout(() => setShowArrow(false), 4500);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout11);
      clearTimeout(timeout22);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className=" sticky z-20 bg-white top-0 h-16 flex items-center justify-between border-b border-black lg:px-27">
      <div>
        <img src={logo} alt="Logo" className=" h-24 w-24 lg:h-32 lg:w-32" />
      </div>
      <div className=" flex">
        <div className="flex space-x-8 mx-8 items-center justify-center">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="hidden p-2 text-md font-semibold relative lg:flex items-center justify-center hover:text-red-400"
            >
              <span>{item.name}</span>
              {item.dropDown && (
                <span className="absolute -right-3 top-1/2 transform -translate-y-1/2 text-lg font-bold">
                  <GoDotFill />
                </span>
              )}
            </a>
          ))}
          {!showIcon && <div className=" h-10 w-10"></div>}
          <AnimatePresence>
            {showIcon && (
              <motion.div
                initial={{ y: -60, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 100, // higher = snappier bounce
                  damping: 12, // lower = more bounce
                  mass: 1,
                }}
              >
                <LuSunDim className="h-10 w-10" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className=" relative">
          <Button className=" hidden lg:flex h-12 w-34 text-lg hover:cursor-pointer">
            Contact
          </Button>

          <div className=" pr-2">
            <IoReorderThreeOutline className=" h-10 w-10 lg:hidden hover:cursor-pointer" />
          </div>

          <AnimatePresence>
            {showArrow && (
              <motion.div
                initial={{ x: 60, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: { duration: 0.8, ease: "easeInOut" },
                }}
                exit={{
                  x: 10,
                  opacity: 0,
                  transition: { duration: 0.5, ease: "easeInOut" },
                }}
                className=" absolute -bottom-11 -left-15 lg:-left-24  flex w-full h-full items-center justify-center hover:cursor-pointer"
              >
                <img src={darkArrow} alt="Dark Arrow" className=" h-13 w-13" />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {show && (
              <motion.div
                initial={{ y: -60, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                exit={{
                  y: -60,
                  opacity: 0,
                  transition: { duration: 0.5, ease: "easeInOut" },
                }}
                transition={{
                  type: "spring",
                  stiffness: 100, // higher = snappier bounce
                  damping: 12, // lower = more bounce
                  mass: 1,
                }}
                className="absolute flex space-x-1 -bottom-14 -left-3 lg:-left-0"
              >
                <div className="flex flex-col -space-y-1.5">
                  <h2 className="font-bold text-lg">Switch</h2>
                  <h2 className="font-bold text-lg">Mode</h2>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default Navbar;
