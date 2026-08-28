const apiKey = "AIzaSyAkfL5Lt1I3iY5AM_kFDvrxQLT-z82SASw";

function getLocation() {
    const cache = JSON.parse(
        localStorage.getItem("cachedLocation") || "{}"
    );

    const now = Date.now();

    // Use cached location if it is less than 10 minutes old
    if (cache.timestamp && now - cache.timestamp < 10 * 60 * 1000) {
        useLocation(cache.lat, cache.lng);
    } else {
        navigator.geolocation.getCurrentPosition(
            pos => {
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;

                localStorage.setItem(
                    "cachedLocation",
                    JSON.stringify({
                        lat,
                        lng,
                        timestamp: now
                    })
                );

                useLocation(lat, lng);
            },
            () => {
                alert("Location access denied or unavailable.");
            }
        );
    }
}


async function useLocation(lat, lng) {
    const endpoint =
        "https://places.googleapis.com/v1/places:searchNearby";

    const requestBody = {
        includedTypes: ["cafe"],
        maxResultCount: 20,
        locationRestriction: {
            circle: {
                center: {
                    latitude: lat,
                    longitude: lng
                },
                radius: 3000
            }
        }
    };

    try {
        const response = await fetch(endpoint, {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "X-Goog-Api-Key": apiKey,

                "X-Goog-FieldMask":
                    "places.id," +
                    "places.displayName," +
                    "places.rating," +
                    "places.photos"
            },

            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorText = await response.text();

            console.error(
                "Google Places API error:",
                response.status,
                errorText
            );

            alert("Error fetching cafes. Check the console.");
            return;
        }

        const data = await response.json();

        console.log("Places API response:", data);

        if (data.places && data.places.length > 0) {
            displayCards(data.places);
        } else {
            alert("No cafes found nearby.");
        }

    } catch (e) {
        console.error("Error fetching Places API:", e);
        alert("Error fetching cafes.");
    }
}


function displayCards(cafes) {
    const container = document.querySelector(".cards");

    container.innerHTML = "";

    cafes.forEach((cafe, i) => {

        // Create wrapper
        const wrapper = document.createElement("div");

        wrapper.className = "swipe-wrapper";
        wrapper.style.zIndex = 200 - i;


        // Create card
        const card = document.createElement("div");

        card.className = "location-card";


        // Get cafe name
        const cafeName =
            cafe.displayName?.text || "Unknown Cafe";


        // Get rating
        const rating =
            cafe.rating || "N/A";


        // Get photo
        let imgUrl =
             "https://placehold.co/400x250?text=No+Image";

        if (cafe.photos && cafe.photos.length > 0) {

            const photoName = cafe.photos[0].name;

            imgUrl =
                `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=400&key=${apiKey}`;
        }


        // Store cafe information
        const cafeData = {
            name: cafeName,

            place_id: cafe.id,

            rating: rating
        };


        // Add information to card
        card.innerHTML = `
            <img
                src="${imgUrl}"
                alt="${cafeName}"
            />

            <h3>${cafeName}</h3>

            <p>⭐️ Rating: ${rating}</p>

            <p>
                <small>
                    Swipe right to save 💖
                </small>
            </p>
        `;


        // Add card to wrapper
        wrapper.appendChild(card);


        // Add wrapper to container
        container.appendChild(wrapper);


        // Hammer.js
        const hammertime = new Hammer(wrapper);


        // Swipe left = reject
        hammertime.on("swipeleft", () => {

            wrapper.style.transform =
                "translateX(-150%) rotate(-15deg)";

            wrapper.style.opacity = 0;

            setTimeout(() => {
                wrapper.remove();
            }, 300);
        });


        // Swipe right = save
        hammertime.on("swiperight", () => {

            saveCafe(JSON.stringify(cafeData));

            wrapper.style.transform =
                "translateX(150%) rotate(15deg)";

            wrapper.style.opacity = 0;

            setTimeout(() => {
                wrapper.remove();
            }, 300);
        });

    });
}


function saveCafe(cafeJSON) {

    const cafe = JSON.parse(cafeJSON);

    let saved = JSON.parse(
        localStorage.getItem("savedCafes") || "[]"
    );


    // Check if cafe is already saved
    if (!saved.find(c => c.place_id === cafe.place_id)) {

        saved.push(cafe);

        localStorage.setItem(
            "savedCafes",
            JSON.stringify(saved)
        );

        alert(`${cafe.name} saved!`);

    } else {

        alert(`${cafe.name} is already saved.`);

    }
}


async function showSaved() {

    const container = document.querySelector(".cards");
    container.innerHTML = "";

    const saved = JSON.parse(localStorage.getItem("savedCafes") || "[]");

    if (saved.length === 0) {
        container.innerHTML = "<p>No saved cafes yet 😢</p>";
        return;
    }

    for (const cafe of saved) {
        let imgUrl = "https://placehold.co/400x250?text=No+Image";

        try {
            const res = await fetch(
                `https://places.googleapis.com/v1/places/${cafe.place_id}?fields=photos`,
                { headers: { "X-Goog-Api-Key": apiKey } }
            );
            const data = await res.json();
            if (data.photos && data.photos.length > 0) {
                imgUrl = `https://places.googleapis.com/v1/${data.photos[0].name}/media?maxWidthPx=400&key=${apiKey}`;
            }
        } catch (e) {
            console.error("Photo fetch failed:", e);
        }

        const card = document.createElement("div");
        card.className = "location-card";
        card.innerHTML = `
            <img src="${imgUrl}" alt="${cafe.name}" />
            <h3>${cafe.name}</h3>
            <p>⭐️ Rating: ${cafe.rating}</p>
        `;
        container.appendChild(card);
    }
}