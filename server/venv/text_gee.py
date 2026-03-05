import ee

ee.Initialize()

wayanad = ee.Geometry.Point([76.1320, 11.6854])

image = (
    ee.ImageCollection("COPERNICUS/S2_SR")
    .filterBounds(wayanad)
    .filterDate("2023-01-01", "2023-01-31")
    .sort("CLOUDY_PIXEL_PERCENTAGE")
    .first()
)

print("✅ Earth Engine Connected Successfully!")
print(image.getInfo())