// Array met alle beschikbare nummers
const songs = [

    { songName: "Blinding Lights-TheWeeknd", filePath: "songs/4.mp3", coverPath: "covers/Blinding Lights - The Weeknd.jpg" },

    { songName: "Call Out My Name-TheWeeknd", filePath: "songs/5.mp3", coverPath: "covers/Call Out My Name - The Weeknd.jpg" },

    { songName: "Die For You-TheWeeknd", filePath: "songs/28.mp3", coverPath: "covers/Die For You-TheWeeknd.jpg" },

    { songName: "Starboy-TheWeeknd", filePath: "songs/63.mp3", coverPath: "covers/Starboy - The Weeknd.jpg" },



    { songName: "Afsanay-Young Stunners", filePath: "songs/11.mp3", coverPath: "covers/Afsanay-Young Stunners.jpg" },

    { songName: "Agency-Young Stunners", filePath: "songs/12.mp3", coverPath: "covers/Agency-Young Stunners.jpg" },

    { songName: "Asli Hai-Young Stunners", filePath: "songs/17.mp3", coverPath: "covers/Asli Hai-Young Stunners.jpg" },

    { songName: "Don't Mind-Young Stunners", filePath: "songs/31.mp3", coverPath: "covers/Don't Mind-Young Stunners.jpg" },



    { songName: "Attention-Charlie Puth", filePath: "songs/2.mp3", coverPath: "covers/Attention - Charlie Puth.jpg" },

    { songName: "Light Switch-Charlie Puth", filePath: "songs/10.mp3", coverPath: "covers/Light Switch -Charlie Puth.jpg" },

    { songName: "We Don't Talk-Charlie Puth", filePath: "songs/68.mp3", coverPath: "covers/We Don't Talk Anymore - Charlie Puth.jpg" },



    { songName: "Levitating-Dua Lipa", filePath: "songs/45.mp3", coverPath: "covers/Levitating-Dua Lipa.jpg" },

    { songName: "No Lie-Dua Lipa", filePath: "songs/55.mp3", coverPath: "covers/No Lie-Dua Lipa.jpg" },



    { songName: "Bad Guy-Billie Eilish", filePath: "songs/19.mp3", coverPath: "covers/Bad Guy-Billie Eilish.jpg" },

    { songName: "Lovely-Billie Eilish", filePath: "songs/48.mp3", coverPath: "covers/Lovely-Billie Eilish.jpg" },



    { songName: "Closer-The Chainsmokers", filePath: "songs/24.mp3", coverPath: "covers/Closer-The Chainsmokers.jpg" },

    { songName: "Takeaway-The Chainsmokers", filePath: "songs/65.mp3", coverPath: "covers/Takeaway-The Chainsmokers.jpg" },



    { songName: "Cake By The Ocean-DNCE", filePath: "songs/23.mp3", coverPath: "covers/Cake By The Ocean-DNCE.jpg" },

    { songName: "My Universe-Coldplay", filePath: "songs/53.mp3", coverPath: "covers/My Universe-Coldplay.jpg" },

    { songName: "Sunflower-Swae Lee", filePath: "songs/64.mp3", coverPath: "covers/Sunflower-Swae Lee.jpg" },

    { songName: "What Makes You Beautiful-1D", filePath: "songs/70.mp3", coverPath: "covers/What Makes You Beautiful-1D.jpg" },

    { songName: "Lucid Dreams-Juice WRLD", filePath: "songs/50.mp3", coverPath: "covers/Lucid Dreams-Juice WRLD.jpg" },

    { songName: "Sorry-Justin Bieber", filePath: "songs/62.mp3", coverPath: "covers/Sorry-Justin Bieber.jpg" },

    { songName: "Djadja-Aya Nakamura", filePath: "songs/29.mp3", coverPath: "covers/Djadja-Aya Nakamura.jpg" }

];
// Houdt bij welk nummer momenteel actief is
let songIndex = 0;

// Maakt een audio speler aan
let audioElement = new Audio();

// Houdt geselecteerde artiest bij
let currentArtist = null;

// Houdt huidige zoekopdracht bij
let currentSearch = "";

// Speel/Pauze knop
const masterPlay = document.getElementById("masterPlay");

// Voortgangsbalk van de muziekspeler
const ProgressBar = document.getElementById("ProgressBar");

// Element waarin huidige songnaam wordt weergegeven
const masterSongName = document.getElementById("masterSongName");

// Afbeelding/GIF van huidig nummer
const gif = document.getElementById("gif");

// Container waarin alle nummers worden geplaatst
const songContainer = document.getElementById("songContainer");

// Zoekveld
const searchInput = document.getElementById("searchInput");

// Knop om zoekopdracht te wissen
const clearSearch = document.getElementById("clearSearch");

// Container met artiestenkaarten
const featuredArtists =
    document.getElementById("featuredArtists");

// Titel boven de resultaten
const songsTitle =
    document.getElementById("songsTitle");

// Alle artiestenkaarten ophalen
const artistCards =
    document.querySelectorAll(".artist-card");

// Toont totaal aantal nummers op de pagina
document.getElementById("songCount").textContent =
    songs.length;

// Laadt alle nummers direct bij openen van de pagina
renderSongs(songs);

// Functie die nummers op de pagina plaatst
function renderSongs(songArray) {

    // Leegt eerst de container
    songContainer.innerHTML = "";

    // Loopt door alle nummers heen
    songArray.forEach(song => {

        // Voegt nummerkaart toe aan de pagina
        songContainer.innerHTML += `

            <div class="songitem">

                <!-- Albumcover -->
                <img
                    src="${song.coverPath}"
                    alt="${song.songName}"
                >

                <div class="song-content">

                    <!-- Naam van het nummer -->
                    <span class="songName">
                        ${song.songName}
                    </span>

                    <div class="songlistplay">

                        <!-- Speelknop -->
                        <i
                            class="far fa-play-circle songItemPlay"
                            data-index="${songs.indexOf(song)}"
                        ></i>

                    </div>

                </div>

            </div>

        `;
    });

    // Voegt klik-events toe aan alle speelknoppen
    attachSongEvents();
}

// Werkt zoek- en filterresultaten bij
function updateResults() {

    // Kopie van alle nummers
    let filteredSongs = [...songs];

    // Filter op artiest
    if (currentArtist) {

        filteredSongs = filteredSongs.filter(song =>
            song.songName.includes(currentArtist)
        );
    }

    // Filter op zoektekst
    if (currentSearch !== "") {

        filteredSongs = filteredSongs.filter(song =>
            song.songName
                .toLowerCase()
                .includes(
                    currentSearch.toLowerCase()
                )
        );
    }

    // Toont gefilterde nummers
    renderSongs(filteredSongs);

    // Controleert of een filter actief is
    if (
        currentArtist ||
        currentSearch !== ""
    ) {

        // Verbergt aanbevolen artiesten
        featuredArtists.style.display = "none";

        // Toont aantal gevonden resultaten
        songsTitle.textContent =
            `Results (${filteredSongs.length})`;

    } else {

        // Toont aanbevolen artiesten
        featuredArtists.style.display = "block";

        // Zet standaard titel terug
        songsTitle.textContent =
            "All Songs";
    }
}

// Zoekt tijdens typen
searchInput.addEventListener("input", () => {

    // Slaat zoektekst op
    currentSearch =
        searchInput.value;

    // Vernieuwt resultaten
    updateResults();

});

// Reset alle filters
clearSearch.addEventListener("click", () => {

    // Wis zoekopdracht
    currentSearch = "";

    // Verwijder artiestfilter
    currentArtist = null;

    // Maak zoekveld leeg
    searchInput.value = "";

    // Haal actieve stijl weg bij artiestenkaarten
    artistCards.forEach(card =>
        card.classList.remove("active")
    );

    // Toon alle nummers opnieuw
    updateResults();

});

// Klikfunctie voor artiestenkaarten
artistCards.forEach(card => {

    card.addEventListener("click", () => {

        // Haalt artiestnaam uit data-attribuut
        const artist =
            card.dataset.artist;

        // Controleert of dezelfde artiest opnieuw wordt aangeklikt
        if (currentArtist === artist) {

            // Verwijdert filter
            currentArtist = null;

            card.classList.remove("active");

        } else {

            // Verwijdert actieve stijl van andere kaarten
            artistCards.forEach(c =>
                c.classList.remove("active")
            );

            // Zet geselecteerde artiest
            currentArtist = artist;

            // Geeft actieve stijl
            card.classList.add("active");
        }

        // Vernieuwt resultaten
        updateResults();

    });

});

// Voegt klikfunctionaliteit toe aan speelknoppen
function attachSongEvents() {

    // Selecteert alle speelknoppen
    const buttons =
        document.querySelectorAll(".songItemPlay");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            // Zet alle knoppen terug naar play-icoon
            document
                .querySelectorAll(".songItemPlay")
                .forEach(playButton => {

                    playButton.classList.remove(
                        "fa-pause-circle"
                    );

                    playButton.classList.add(
                        "fa-play-circle"
                    );

                });

            // Haalt index van geselecteerd nummer op
            songIndex =
                parseInt(
                    button.dataset.index
                );

            // Start nummer
            playSong(songIndex);

            // Verandert icoon naar pauze
            button.classList.remove(
                "fa-play-circle"
            );

            button.classList.add(
                "fa-pause-circle"
            );

        });

    });

}

// Speelt geselecteerd nummer af
function playSong(index) {

    // Zet audiobestand
    audioElement.src =
        songs[index].filePath;

    // Start vanaf begin
    audioElement.currentTime = 0;

    // Speel nummer af
    audioElement.play();

    // Toont naam van huidig nummer
    masterSongName.textContent =
        songs[index].songName;

    // Toont coverafbeelding
    gif.src =
        songs[index].coverPath;

    // Maakt cover zichtbaar
    gif.style.opacity = 1;

    // Verandert hoofdknop naar pauze
    masterPlay.classList.remove(
        "fa-play-circle"
    );

    masterPlay.classList.add(
        "fa-pause-circle"
    );

}// Speel/Pauze knop in de muziekspeler
masterPlay.addEventListener("click", () => {

    // Controleert of er momenteel geen nummer speelt
    if (
        audioElement.paused ||
        audioElement.currentTime <= 0
    ) {

        // Start het afspelen van muziek
        audioElement.play();

        // Verandert icoon naar pauze
        masterPlay.classList.remove(
            "fa-play-circle"
        );

        masterPlay.classList.add(
            "fa-pause-circle"
        );

        // Maakt coverafbeelding volledig zichtbaar
        gif.style.opacity = 1;

    } else {

        // Pauzeert de muziek
        audioElement.pause();

        // Verandert icoon naar play
        masterPlay.classList.remove(
            "fa-pause-circle"
        );

        masterPlay.classList.add(
            "fa-play-circle"
        );

        // Maakt coverafbeelding iets transparanter
        gif.style.opacity = .6;

    }

});

// Wordt uitgevoerd tijdens het afspelen van muziek
audioElement.addEventListener(
    "timeupdate",
    () => {

        // Controleert of de duur van het nummer bekend is
        if (
            !isNaN(audioElement.duration)
        ) {

            // Berekent hoeveel procent van het nummer is afgespeeld
            const progress =
                parseInt(
                    (
                        audioElement.currentTime /
                        audioElement.duration
                    ) * 100
                );

            // Werkt de voortgangsbalk bij
            ProgressBar.value =
                progress;

        }

    }
);

// Wanneer gebruiker handmatig de voortgangsbalk wijzigt
ProgressBar.addEventListener(
    "change",
    () => {

        // Springt naar gekozen positie in het nummer
        audioElement.currentTime =
            (
                ProgressBar.value *
                audioElement.duration
            ) / 100;

    }
);

// Volgende nummer knop
document
    .getElementById("next")
    .addEventListener("click", () => {

        // Verhoogt nummerindex
        songIndex++;

        // Controleert of laatste nummer bereikt is
        if (
            songIndex >= songs.length
        ) {

            // Start opnieuw bij eerste nummer
            songIndex = 0;

        }

        // Speelt volgend nummer af
        playSong(songIndex);

    });

// Vorige nummer knop
document
    .getElementById("previous")
    .addEventListener("click", () => {

        // Verlaagt nummerindex
        songIndex--;

        // Controleert of gebruiker voor eerste nummer zit
        if (
            songIndex < 0
        ) {

            // Gaat naar laatste nummer in de lijst
            songIndex =
                songs.length - 1;

        }

        // Speelt vorig nummer af
        playSong(songIndex);

    });

// Wordt uitgevoerd wanneer een nummer volledig is afgelopen
audioElement.addEventListener(
    "ended",
    () => {

        // Gaat automatisch naar het volgende nummer
        songIndex++;

        // Controleert of laatste nummer bereikt is
        if (
            songIndex >= songs.length
        ) {

            // Begint opnieuw bij eerste nummer
            songIndex = 0;

        }

        // Speelt automatisch volgend nummer af
        playSong(songIndex);

    }
);