// [width, height, has a 480px-wide "-480.webp" version]
const sizes = {
  "/assets/images/ss-hose-nipple.webp": [1200, 995, true],
  "/assets/images/custom-cnc-nipples.webp": [1200, 1000, true],
  "/assets/images/marine-port-piping.webp": [275, 183, false],
  "/assets/images/oil-gas-energy-plant.webp": [517, 386, true],
  "/assets/images/pharma-clean-utilities.webp": [516, 387, true],
  "/assets/images/ss-hex-nipple.webp": [1200, 1171, true],
  "/assets/images/ss-pipe-fittings-range.webp": [1200, 800, true],
  "/assets/images/chemical-process-line.webp": [501, 612, true],
  "/assets/images/cnc-turning-ss-nipple.webp": [1200, 675, true],
  "/assets/images/food-beverage-cip-skid.webp": [488, 409, true],
  "/assets/images/hero-ss-nipples-workshop.webp": [1200, 670, true],
  "/assets/images/ss-nipples-304-316-bsp-npt.webp": [1200, 896, true],
  "/assets/images/ss-barrel-nipple.webp": [1200, 1128, true],
  "/assets/images/water-treatment-clarifier.webp": [1200, 900, true],
  "/assets/images/cnc-machinist-workshop.webp": [1200, 675, true],
  "/assets/images/nipple-range.webp": [1200, 750, true],
  "/assets/images/counted-carton.webp": [1200, 900, true],
  "/assets/images/schedule-40-80-160.webp": [1200, 900, true],
  "/assets/images/gauge-check.webp": [1200, 900, true]
};

// Every product picture is drawn at one size
export const imageSize = (src) => (src.startsWith('/assets/images/products/') ? [1000, 750, true] : sizes[src] || []);
