export default async function handler(req, res) {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const { action } = req.query;

  try {
    if (action === "search") {
      const { lat, lng } = req.query;

      const response = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "places.id,places.displayName,places.rating,places.photos"
        },
        body: JSON.stringify({
          includedTypes: ["cafe"], 
          maxResultCount: 20,
          locationRestriction: {
            circle: { center: { latitude: Number(lat), longitude: Number(lng) }, radius: 3000 }
          }
        })
      });

      const data = await response.json();
      return res.status(response.status).json(data);
    }

    if (action === "photo") {
      const { photoName } = req.query;

      const response = await fetch(
        `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=400&key=${apiKey}`
      );

      // Forward the actual image bytes back to the browser
      const buffer = await response.arrayBuffer();
      res.setHeader("Content-Type", response.headers.get("content-type") || "image/jpeg");
      return res.status(response.status).send(Buffer.from(buffer));
    }

    if (action === "details") {
      const { placeId } = req.query;

      const response = await fetch(
        `https://places.googleapis.com/v1/places/${placeId}`,
        { 
          headers: { 
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": "photos" 
          } 
        }
      );

      const data = await response.json();
      return res.status(response.status).json(data);
    }

    return res.status(400).json({ error: "Unknown action" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Server error" });
  }
}