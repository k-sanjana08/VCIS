// Generate realistic satellite reflectance values
export function generateSatelliteData() {

  // realistic reflectance ranges for vegetation
  const red = 0.1 + Math.random() * 0.15;   // 0.1 - 0.25
  const nir = 0.5 + Math.random() * 0.3;    // 0.5 - 0.8
  const blue = 0.05 + Math.random() * 0.1;  // 0.05 - 0.15
  const green = 0.1 + Math.random() * 0.2;  // 0.1 - 0.3

  return { red, nir, blue, green };
}


// NDVI
export function calculateNDVI(nir, red) {
  return ((nir - red) / (nir + red)).toFixed(3);
}


// EVI
export function calculateEVI(nir, red, blue) {
  return (2.5 * (nir - red) / (nir + 6 * red - 7.5 * blue + 1)).toFixed(3);
}


// NDWI
export function calculateNDWI(green, nir) {
  return ((green - nir) / (green + nir)).toFixed(3);
}