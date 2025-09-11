import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const SwitchModeBanner = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Show after slight delay
    const timeout1 = setTimeout(() => setShow(true), 500); // optional delay before entering

    // Hide after 3 seconds
    const timeout2 = setTimeout(() => setShow(false), 3500);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, []);

  return (
    <div className="relative">
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.4 }}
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
  );
};

export default SwitchModeBanner;
