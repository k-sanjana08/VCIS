from flask import Flask, request, jsonify
from flask_cors import CORS
import ee

# --------------------------------------------------
# Initialize Flask
# --------------------------------------------------
app = Flask(__name__)
CORS(app)

# --------------------------------------------------
# Initialize Earth Engine (IMPORTANT)
# --------------------------------------------------
ee.Initialize(project='vcis-project')


# --------------------------------------------------
# Health Check Route
# --------------------------------------------------
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "VCIS Backend Running Successfully 🚀"})


# --------------------------------------------------
# Main Analysis Route
# --------------------------------------------------
@app.route("/analyze", methods=["POST"])
def analyze():

    try:
        data = request.json

        lat = float(data["latitude"])
        lon = float(data["longitude"])
        start_date = data["startDate"]
        end_date = data["endDate"]

        # Create analysis point
        point = ee.Geometry.Point([lon, lat])
        region = point.buffer(5000)  # 5 km buffer

        # Load Sentinel-2
        collection = (
            ee.ImageCollection("COPERNICUS/S2_SR")
            .filterBounds(region)
            .filterDate(start_date, end_date)
            .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20))
        )

        image = collection.median()

        # ---------------------------
        # Vegetation Indices
        # ---------------------------

        # NDVI
        ndvi = image.normalizedDifference(["B8", "B4"]).rename("NDVI")

        # EVI
        evi = image.expression(
            "2.5*((NIR-RED)/(NIR+6*RED-7.5*BLUE+1))",
            {
                "NIR": image.select("B8"),
                "RED": image.select("B4"),
                "BLUE": image.select("B2"),
            },
        ).rename("EVI")

        # NDWI
        ndwi = image.normalizedDifference(["B3", "B8"]).rename("NDWI")

        # NDBI
        ndbi = image.normalizedDifference(["B11", "B8"]).rename("NDBI")

        # Combine all
        combined = ndvi.addBands([evi, ndwi, ndbi])

        # Get mean values
        stats = combined.reduceRegion(
            reducer=ee.Reducer.mean(),
            geometry=region,
            scale=10,
            maxPixels=1e9
        )

        result = stats.getInfo()

        return jsonify({
            "NDVI": result.get("NDVI"),
            "EVI": result.get("EVI"),
            "NDWI": result.get("NDWI"),
            "NDBI": result.get("NDBI"),
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# --------------------------------------------------
# Run Server
# --------------------------------------------------
if __name__ == "__main__":
    app.run(debug=True)