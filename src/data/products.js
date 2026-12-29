import casualSm from "../assets/optimized/shirt-240.webp";
import casualMd from "../assets/optimized/shirt-420.webp";
import casualLg from "../assets/optimized/shirt-563.webp";
import shirtSm from "../assets/optimized/shirt2-240.webp";
import shirtMd from "../assets/optimized/shirt2-420.webp";
import shirtLg from "../assets/optimized/shirt2-564.webp";
import womenShirtSm from "../assets/optimized/shirt3-240.webp";
import womenShirtLg from "../assets/optimized/shirt3-405.webp";

// Sample catalogue, not live inventory. Prices and checkout need real store data.
// image is the largest variant and acts as the src fallback. srcSet lets the
// browser pick a width that matches the slot, so phones never download the
// desktop-sized file. width and height are the intrinsic pixels of image, so
// the browser can reserve the space before the file arrives.
export const products = [
  {
    id: "casual",
    name: "Blue textured short-sleeve shirt",
    category: "Men",
    image: casualLg,
    srcSet: `${casualSm} 240w, ${casualMd} 420w, ${casualLg} 563w`,
    width: 563,
    height: 764,
    detail: "A blue short-sleeve button shirt with a textured look and one chest pocket.",
  },
  {
    id: "shirt",
    name: "Navy striped short-sleeve shirt",
    category: "Men",
    image: shirtLg,
    srcSet: `${shirtSm} 240w, ${shirtMd} 420w, ${shirtLg} 564w`,
    width: 564,
    height: 751,
    detail: "A short-sleeve button shirt with broad navy and white vertical stripes.",
  },
  {
    id: "women-shirt",
    name: "White checked tie-front shirt",
    category: "Women",
    image: womenShirtLg,
    srcSet: `${womenShirtSm} 240w, ${womenShirtLg} 405w`,
    width: 405,
    height: 523,
    detail: "A white short-sleeve button shirt with fine dark checks and a tie-front hem.",
  },
];
export const categories = ["All", "Women", "Men"];
