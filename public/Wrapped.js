// Haalt alle parameters uit de URL op
const params = new URLSearchParams(window.location.search);

// Haalt de Spotify access token uit de URL
const token = params.get("token");

// Standaard aantal top nummers dat getoond wordt
let selectedLimit = 5;

// Controleert of er een token aanwezig is
if (!token) {
    // Stuur gebruiker terug naar de loginpagina
    window.location.href = "/login";
}

// Functie om gegevens op te halen uit de Spotify API
async function spotifyFetch(endpoint) {

    // Stuurt een verzoek naar Spotify
    const response = await fetch(
        `https://api.spotify.com/v1/${endpoint}`,
        {
            headers: {
                // Voegt het access token toe voor autorisatie
                Authorization: `Bearer ${token}`
            }
        }
    );

    // Zet het antwoord om naar JSON
    return await response.json();
}

// Genereert een persoonlijkheid op basis van muziekgenres
function generatePersonality(genres) {

    // Zet alle genres om naar één kleine tekststring
    const text = genres.join(" ").toLowerCase();

    // Controleert op Hip-Hop of Rap
    if (
        text.includes("hip hop") ||
        text.includes("rap")
    ) {

        return {
            title: "THE TRENDSETTER",
            description:
                "You love discovering the hottest artists and staying ahead of music trends."
        };
    }

    // Controleert op R&B of Soul
    if (
        text.includes("r&b") ||
        text.includes("soul")
    ) {

        return {
            title: "THE NIGHT OWL",
            description:
                "Your playlists come alive late at night and match every mood perfectly."
        };
    }

    // Controleert op Dance of EDM
    if (
        text.includes("dance") ||
        text.includes("edm")
    ) {

        return {
            title: "THE ENERGY MACHINE",
            description:
                "You thrive on high energy tracks and upbeat rhythms."
        };
    }

    // Standaard persoonlijkheid wanneer geen genre matcht
    return {
        title: "THE EXPLORER",
        description:
            "You enjoy a wide variety of music and constantly discover new sounds."
    };
}

// Hoofdfunctie die alle Spotify gegevens ophaalt
async function loadSpotifyData() {

    try {

        // Haalt profielgegevens van de gebruiker op
        const profile =
            await spotifyFetch("me");

        // Haalt top 5 artiesten op
        const topArtists =
            await spotifyFetch(
                "me/top/artists?limit=5"
            );

        // Haalt top nummers op volgens gekozen limiet
        const topTracks =
            await spotifyFetch(
                `me/top/tracks?limit=${selectedLimit}`
            );

        // Haalt recent afgespeelde nummers op
        const recentTracks =
            await spotifyFetch(
                "me/player/recently-played?limit=10"
            );

        // Slaat recent afgespeelde nummers lokaal op
        localStorage.setItem(
            "recentTracks",
            JSON.stringify(
                recentTracks.items.map(item => ({
                    // Naam van het nummer
                    name: item.track.name,

                    // Naam van de artiest
                    artist: item.track.artists[0].name,

                    // Tijdstip waarop het nummer werd afgespeeld
                    playedAt: item.played_at,

                    // Albumafbeelding
                    image: item.track.album.images[0]?.url
                }))
            )
        );

        // Haalt top 50 nummers op voor statistieken
        const top50Tracks =
            await spotifyFetch(
                "me/top/tracks?limit=50"
            );

        // Vult alle Wrapped onderdelen met gegevens
        await populateWrapped(
            profile,
            topArtists,
            topTracks,
            top50Tracks
        );

    } catch(error) {

        // Laat eventuele fouten zien in de console
        console.error(
            "Spotify error:",
            error
        );

    }

}

// Functie die alle data op de pagina plaatst
async function populateWrapped(
    profile,
    topArtists,
    topTracks,
    top50Tracks
) {

    // Zoekt alle filterknoppen voor Top Songs
    document
        .querySelectorAll(
            ".song-filter button"
        )
        .forEach(button => {

            // Voegt click-event toe aan iedere knop
            button.addEventListener(
                "click",
                async () => {

                    // Wijzigt het aantal nummers dat getoond wordt
                    selectedLimit =
                        parseInt(
                            button.dataset.limit
                        );

                    // Laadt alle gegevens opnieuw
                    await loadSpotifyData();
                }
            );

        });

    // Pak de meest beluisterde artiest
    const topArtist =
        topArtists.items[0];

    // Haal extra artiestinformatie op
    const artist =
        await spotifyFetch(
            `artists/${topArtist.id}`
        );

    // Haal populairste nummers van de artiest op
    const artistTopTracks =
        await spotifyFetch(
            `artists/${topArtist.id}/top-tracks?market=NL`
        );

    // Pak het meest beluisterde nummer
    const song =
        topTracks.items[0];

    // Object om nummers per releasejaar op te slaan
    const releaseYears = {};

    // Loop door alle top 50 nummers
    top50Tracks.items.forEach(track => {

        // Haal het releasejaar op
        const year =
            track.album.release_date.substring(0, 4);

        // Tel hoeveel nummers uit elk jaar komen
        releaseYears[year] =
            (releaseYears[year] || 0) + 1;

    });

    // Zoek het meest voorkomende releasejaar
    const mostCommonYear =
        Object.entries(releaseYears)
            .sort((a, b) => b[1] - a[1])[0]?.[0];

    // Element waarin het muziek tijdperk getoond wordt
    const musicEraCounter =
        document.getElementById(
            "musicEraCounter"
        );

    // Controleert of element bestaat
    if (musicEraCounter) {

        // Toont het meest voorkomende jaar
        musicEraCounter.textContent =
            mostCommonYear;
    }

    // Haal alle genres van alle top artiesten op
    const allGenres =
        topArtists.items.flatMap(
            artist => artist.genres || []
        );

    // Maakt een lijst met unieke genres zonder dubbele waarden
const uniqueGenres =
        [...new Set(allGenres)];

// OVERVIEW

// Toont een willekeurig aantal luisterminuten
document.getElementById(
        "minutesCounter"
    ).textContent =
        Math.floor(
            Math.random() * 100000
        ) + 50000;

// Pakt het element voor het aantal nummers
const songsCounter =
    document.getElementById(
        "songsCounter"
    );

// Controleert of het element bestaat
if (songsCounter) {

    // Toont hoeveel topnummers zijn opgehaald
    songsCounter.textContent =
        topTracks.items.length;
}

// Pakt het element voor aantal artiesten
const artistsCounter =
    document.getElementById(
        "artistsCounter"
    );

// Controleert of het element bestaat
if (artistsCounter) {

    // Toont hoeveel topartiesten zijn opgehaald
    artistsCounter.textContent =
        topArtists.items.length;
}

// Pakt het element voor aantal genres
const genresCounter =
    document.getElementById(
        "genresCounter"
    );

// Controleert of het element bestaat
if (genresCounter) {

    // Toont aantal unieke genres
    genresCounter.textContent =
        uniqueGenres.length;
}

// TOP ARTIST

// Zet naam van favoriete artiest op de pagina
document.getElementById(
    "topArtistName"
).textContent =
    artist.name;

// Pakt populairste nummer van de artiest
const artistBiggestTrack =
    artistTopTracks?.tracks?.[0];

// Pakt afbeeldingselement van artiest
const artistImage =
    document.getElementById(
        "topArtistImage"
    );

// Controleert of er afbeeldingen beschikbaar zijn
if (
    topArtist.images &&
    topArtist.images.length > 0
) {

    // Zet artiestafbeelding op de pagina
    artistImage.src =
        topArtist.images[0].url;

}

// TOP SONGS

// Pakt container waarin nummers worden geplaatst
const songsContainer =
        document.getElementById(
            "topSongsContainer"
        );

// Maakt container leeg voordat nieuwe nummers worden toegevoegd
songsContainer.innerHTML = "";

// Loopt door alle topnummers heen
topTracks.items.forEach(
        (track, index) => {

            // Voegt nummerkaart toe aan de pagina
            songsContainer.innerHTML += `
                <div class="song-card">

                    <span class="rank">
                        #${index + 1}
                    </span>

                    <h3>
                        ${track.name}
                    </h3>

                    <p>
                        ${track.artists[0].name}
                    </p>

                </div>
            `;
        }
    );

// GENRES

// Pakt container voor genres
const genreContainer =
    document.getElementById(
        "genreContainer"
    );

// Controleert of de container bestaat
if (genreContainer) {

    // Leegt bestaande inhoud
    genreContainer.innerHTML = "";

    // Pakt maximaal 5 genres
    uniqueGenres
        .slice(0, 5)
        .forEach((genre, index) => {

            // Berekent breedte van de balk
            const percentage =
                100 - (index * 15);

            // Voegt genre met voortgangsbalk toe
            genreContainer.innerHTML += `
                <div class="genre">

                    <span>
                        ${genre}
                    </span>

                    <div class="bar">

                        <div
                            class="fill"
                            style="
                                width:${percentage}%;
                                background:#1db954;
                            "
                        ></div>

                    </div>

                </div>
            `;
        });
}

// PERSONALITY

// Bepaalt luisterpersoonlijkheid op basis van genres
const personality =
        generatePersonality(
            uniqueGenres
        );

// Pakt afbeelding voor downloadkaart
const downloadImage =
    document.getElementById(
        "downloadArtistImage"
    );

// Controleert of artiest een afbeelding heeft
if (
    topArtist.images &&
    topArtist.images.length > 0
) {

    // Zorgt ervoor dat html2canvas afbeelding mag gebruiken
    downloadImage.crossOrigin =
        "anonymous";

    // Zet artiestafbeelding in downloadkaart
    downloadImage.src =
        topArtist.images[0].url;

    // Wacht tot afbeelding geladen is
    await new Promise(resolve => {

        downloadImage.onload =
            resolve;

        downloadImage.onerror =
            resolve;

    });
}

// Zet gebruikersnaam in Wrapped downloadkaart
document.getElementById(
    "downloadUserName"
).textContent =
    `${profile.display_name}'s Spotify Wrapped 2026`;

// Zet artiestnaam in downloadkaart
document.getElementById(
    "downloadArtist"
).textContent =
    artist.name;

// Zet topnummer in downloadkaart
document.getElementById(
    "downloadSong"
).textContent =
    song.name;

// Zet muziekperiode in downloadkaart
document.getElementById(
    "downloadEra"
).textContent =
    `${mostCommonYear} ERA`;

// Zet persoonlijkheid in downloadkaart
document.getElementById(
    "downloadPersonality"
).textContent =
    personality.title;

// Zet persoonlijkheidstitel op pagina
document.getElementById(
        "personalityType"
    ).textContent =
        personality.title;

// Zet beschrijving van persoonlijkheid op pagina
document.getElementById(
        "personalityDescription"
    ).textContent =
        personality.description;

// SHARE CARD

// Pakt container voor muziekjaren grafiek
const musicEraBars =
    document.getElementById(
        "musicEraBars"
    );

// Controleert of element bestaat
if (musicEraBars) {

    // Leegt bestaande grafiek
    musicEraBars.innerHTML = "";

    // Object om nummers per jaar op te slaan
    const songsByYear = {};

    // Loopt door top 50 nummers heen
    top50Tracks.items.forEach(track => {

        // Haalt releasejaar van nummer op
        const year =
            track.album.release_date.substring(0, 4);

        // Maakt nieuwe array aan als jaar nog niet bestaat
        if (!songsByYear[year]) {

            songsByYear[year] = [];
        }

        // Voegt nummer toe aan juiste jaar
        songsByYear[year].push(
            track.name
        );
    });

    // Bepaalt het hoogste aantal nummers uit alle jaren
const maxCount =
        Math.max(
            ...Object.values(
                songsByYear
            ).map(
                songs => songs.length
            )
        );

// Loopt door alle jaren heen op volgorde
Object.entries(songsByYear)
        .sort((a, b) => a[0] - b[0])
        .forEach(([year, songs]) => {

            // Berekent de hoogte van de kolom voor dit jaar
            const height =
                (songs.length / maxCount) * 500 + 50;

            // Voegt een balk toe aan de grafiek
            musicEraBars.innerHTML += `
                <div class="era-bar">

                    <!-- Tooltip met extra informatie -->
                    <div class="era-tooltip">

                        <!-- Toont het jaar -->
                        <h4>${year}</h4>

                        <!-- Container met nummers uit dit jaar -->
                        <div class="tooltip-songs">

                            ${songs.map(song => `
                                <div>${song}</div>
                            `).join("")}

                        </div>

                    </div>

                    <!-- Visuele kolom van de grafiek -->
                    <div
                        class="era-column"
                        style="
                            height:${height}px;
                        "
                    ></div>

                    <!-- Jaar onder de kolom -->
                    <span>${year}</span>

                </div>
            `;
        });
}

// SHARE CARD

// Vult de share card met Wrapped informatie
document.getElementById(
        "shareCard"
    ).innerHTML = `
        <h1>
            ${profile.display_name}'s Wrapped
        </h1>

        <p>
            Top Artist:
            ${artist.name}
        </p>

        <p>
            Top Song:
            ${song.name}
        </p>

        <div class="share-buttons">
    <button id="downloadCard">
        Download PNG
    </button>

    <button id="copyLinkCard">
        Link Kopiëren
    </button>
</div>
    `;

// Wacht kort zodat de knop eerst in de pagina staat
setTimeout(() => {

    const shareButton =
        document.getElementById(
            "downloadCard"
        );

    if (shareButton) {

        shareButton.onclick =
        async () => {

            const card =
                document.getElementById(
                    "downloadableWrapped"
                );

            const canvas =
                await html2canvas(
                    card,
                    {
                        scale: 2,
                        backgroundColor: null,
                        useCORS: true
                    }
                );

            const link =
                document.createElement(
                    "a"
                );

            link.download =
                "spotify-wrapped-2026.png";

            link.href =
                canvas.toDataURL(
                    "image/png"
                );

            link.click();
        };
    }

    const copyLinkButton =
        document.getElementById(
            "copyLinkCard"
        );

    if (copyLinkButton) {

        copyLinkButton.onclick =
        async () => {

            const card =
                document.getElementById(
                    "downloadableWrapped"
                );

            const canvas =
                await html2canvas(
                    card,
                    {
                        scale: 2,
                        backgroundColor: null,
                        useCORS: true
                    }
                );

            canvas.toBlob(
                async (blob) => {

                    const url =
                        URL.createObjectURL(
                            blob
                        );

                    await navigator.clipboard.writeText(
                        url
                    );

                    alert(
                        "Link gekopieerd!"
                    );
                },
                "image/png"
            );
        };
    }

}, 100);

// HERO BUTTON

// Pakt de knop "Start Exploring"
const button =
        document.getElementById(
            "startWrapped"
        );

// Controleert of de knop bestaat
if (button) {

    // Voegt klikfunctie toe
    button.addEventListener(
        "click",
        () => {

            // Scrollt soepel naar het overzichtsgedeelte
            document
                .querySelector(
                    ".overview"
                )
                .scrollIntoView({
                    behavior: "smooth"
                });

        }
    );

}

}

// Wordt uitgevoerd wanneer de pagina volledig geladen is
window.addEventListener(
    "load",
    () => {

        // Haalt opgeslagen scrollpositie op
        const savedScroll =
            sessionStorage.getItem(
                "wrappedScroll"
            );

        // Controleert of er een opgeslagen positie is
        if (savedScroll) {

            // Scrolt terug naar de vorige positie
            window.scrollTo(
                0,
                parseInt(savedScroll)
            );

            // Verwijdert de opgeslagen positie
            sessionStorage.removeItem(
                "wrappedScroll"
            );
        }
    }
);

// Start het ophalen van Spotify gegevens
loadSpotifyData();