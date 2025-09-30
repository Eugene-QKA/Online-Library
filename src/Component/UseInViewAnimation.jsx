// UseInViewAnimation.jsx
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

export default function UseInViewAnimation({ children, animationProps, className }) {
  const [ref, inView] = useInView({
    triggerOnce: true, // triggers only once
    threshold: 0.2,    // element is considered in view when 20% visible
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
      {...animationProps}
    >
      {children}
    </motion.div>
  );
}
