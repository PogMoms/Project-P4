// Laadt variabelen uit het .env bestand
require("dotenv").config();

// Importeert Express framework
const express = require("express");

// Importeert module voor bestandspaden
const path = require("path");

// Importeert Axios voor HTTP-verzoeken
const axios = require("axios");

// Maakt Express applicatie aan
const app = express();

// Zorgt ervoor dat bestanden uit de public map bereikbaar zijn
app.use(
    express.static(
        path.join(__dirname, "public")
    )
);

// Haalt Spotify Client ID uit environment variables
const CLIENT_ID =
    process.env.SPOTIFY_CLIENT_ID;

// Haalt Spotify Client Secret uit environment variables
const CLIENT_SECRET =
    process.env.SPOTIFY_CLIENT_SECRET;

// Haalt Redirect URI uit environment variables
const REDIRECT_URI =
    process.env.REDIRECT_URI;

// Login route voor Spotify authenticatie
app.get("/login", (req, res) => {

    // Spotify permissies die de applicatie nodig heeft
    const scope =
        "user-top-read user-read-recently-played";

    // Bouwt de Spotify login URL op
    const spotifyURL =
        "https://accounts.spotify.com/authorize?" +
        new URLSearchParams({
            // OAuth response type
            response_type: "code",

            // Spotify Client ID
            client_id: CLIENT_ID,

            // Gevraagde permissies
            scope,

            // URL waar Spotify na login naartoe terugstuurt
            redirect_uri: REDIRECT_URI
        });

    // Stuurt gebruiker door naar Spotify login
    res.redirect(spotifyURL);

});

// Callback route die Spotify aanroept na succesvolle login
app.get("/callback", async (req, res) => {

    // Ontvangt autorisatiecode van Spotify
    const code = req.query.code;

    try {

        // Wisselt autorisatiecode om voor een access token
        const response =
            await axios.post(
                "https://accounts.spotify.com/api/token",

                // Verstuurt benodigde gegevens naar Spotify
                new URLSearchParams({
                    grant_type: "authorization_code",
                    code,
                    redirect_uri: REDIRECT_URI
                }),

                {
                    headers: {

                        // Maakt Basic Authentication header aan
                        Authorization:
                            "Basic " +
                            Buffer.from(
                                CLIENT_ID +
                                ":" +
                                CLIENT_SECRET
                            ).toString("base64"),

                        // Geeft aan dat gegevens als formulier worden verzonden
                        "Content-Type":
                            "application/x-www-form-urlencoded"
                    }
                }
            );

        // Haalt access token uit Spotify response
        const accessToken =
            response.data.access_token;

        // Stuurt gebruiker door naar Wrapped pagina met token
        res.redirect(
            `/wrapped.html?token=${accessToken}`
        );

    } catch (error) {

        // Logt foutmelding in de serverconsole
        console.error(error.response?.data);

        // Toont foutmelding aan gebruiker
        res.send(
            "Spotify login failed"
        );

    }

});

// Start de server op poort 3000
app.listen(3000, () => {

    // Laat in de console zien dat de server draait
    console.log(
        "Server running on port 3000"
    );

});