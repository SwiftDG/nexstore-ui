import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router";
import heroSm from "../assets/optimized/women-380.webp";
import heroLg from "../assets/optimized/women-564.webp";

export default function Hero() {
  const reducedMotion = useReducedMotion();
  return <section id="top" className="hero-section"><div className="wrap hero-grid">
    <div className="hero-copy"><p className="eyebrow">NEXSTORE / SAMPLE COLLECTION</p><h1>Find something that feels like you.</h1><p>Browse a small fashion collection, search by name and save your picks to a bag. This storefront is a working frontend demo.</p><Link className="primary-button" to="/shop">Explore the collection <ArrowRight size={19} /></Link></div>
    <motion.div className="hero-art" initial={reducedMotion ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .55 }}><div className="hero-shape" aria-hidden="true" /><img src={heroLg} srcSet={`${heroSm} 380w, ${heroLg} 564w`} sizes="(max-width: 680px) 92vw, 46vw" alt="Shopper carrying colourful bags" width="564" height="450" fetchPriority="high" decoding="async" /><span className="hero-art-label">A collection to explore</span></motion.div>
  </div></section>;
}
