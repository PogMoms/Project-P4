// Pakt de container waarin recent afgespeelde nummers worden getoond
const container =
    document.getElementById(
        "recentContainer"
    );

// Haalt recent afgespeelde nummers op uit localStorage
const recentTracks =
    JSON.parse(
        localStorage.getItem(
            "recentTracks"
        )
    ) || [];

// Leegt de container voordat nieuwe items worden toegevoegd
container.innerHTML = "";

// Als Spotify niet gekoppeld is of er geen tracks zijn
if (recentTracks.length === 0) {

    container.innerHTML = `

        <div class="recent-item">

            <span>
                Go to Wrapped and connect Spotify to see recently played.
            </span>

        </div>

    `;

} else {

    // Loopt door alle recent afgespeelde nummers heen
    recentTracks.forEach(track => {

    // Berekent verschil tussen nu en afspeelmoment in milliseconden
    const diffMs =
        Date.now() -
        new Date(track.playedAt).getTime();

    // Zet tijdsverschil om naar minuten
    const minutes =
        Math.floor(diffMs / 60000);

    // Zet minuten om naar uren
    const hours =
        Math.floor(minutes / 60);

    // Zet uren om naar dagen
    const days =
        Math.floor(hours / 24);

    // Zet dagen om naar weken
    const weeks =
        Math.floor(days / 7);

    // Variabele voor leesbare tijdsweergave
    // Variabele voor leesbare tijdsweergave
    let timeText;
    // Controleert of nummer minder dan 1 minuut geleden is afgespeeld
    if (minutes < 1) {

        timeText = "Just now";

    }

    // Controleert of nummer minder dan 1 uur geleden is afgespeeld
    else if (minutes < 60) {

        timeText =
            `${minutes} minute${minutes !== 1 ? "s" : ""} ago`;

    }

    // Controleert of nummer minder dan 1 dag geleden is afgespeeld
    else if (hours < 24) {

        // Bereken resterende minuten
        const remainingMinutes =
            minutes % 60;

        // Zet aantal uren in tekst
        timeText =
            `${hours} hour${hours !== 1 ? "s" : ""}`;

        // Voeg resterende minuten toe indien aanwezig
        if (remainingMinutes > 0) {

            timeText +=
                ` ${remainingMinutes} minute${remainingMinutes !== 1 ? "s" : ""}`;
        }

        // Voeg "ago" toe
        timeText += " ago";

    }

    // Controleert of nummer minder dan 1 week geleden is afgespeeld
    else if (days < 7) {

        // Bereken resterende uren
        const remainingHours =
            hours % 24;

        // Zet aantal dagen in tekst
        timeText =
            `${days} day${days !== 1 ? "s" : ""}`;

        // Voeg resterende uren toe indien aanwezig
        if (remainingHours > 0) {

            timeText +=
                ` ${remainingHours} hour${remainingHours !== 1 ? "s" : ""}`;
        }

        // Voeg "ago" toe
        timeText += " ago";

    }

    // Voor nummers ouder dan een week
    else {

        // Bereken resterende dagen
        const remainingDays =
            days % 7;

        // Zet aantal weken in tekst
        timeText =
            `${weeks} week${weeks !== 1 ? "s" : ""}`;

        // Voeg resterende dagen toe indien aanwezig
        if (remainingDays > 0) {

            timeText +=
                ` ${remainingDays} day${remainingDays !== 1 ? "s" : ""}`;
        }

        // Voeg "ago" toe
        timeText += " ago";
    }

    // Voegt nummer toe aan de pagina
    container.innerHTML += `

        <div class="recent-item">

            <!-- Naam van nummer en artiest -->
            <span>
                ${track.name}
                - ${track.artist}
            </span>

            <!-- Tijd sinds laatst afgespeeld -->
            <span>
                ${timeText}
            </span>

        </div>

    `;
});

}