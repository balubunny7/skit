
/* =========================================
   CINEMATIC SKIT PRESENTATION
   COMPLETE JAVASCRIPT
   ========================================= */

const content = document.getElementById("content");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const replayBtn = document.getElementById("replayBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const slideCount = document.getElementById("slideCount");
const slideNavigator = document.getElementById("slideNavigator");

let currentSlide = 0;
let typingTimer = null;
let animationTimers = [];


/* =========================================
   ALL PRESENTATION SEGMENTS
   ========================================= */

const segments = [

    /* WELCOME */

    {
        type: "welcome",
        title: "WELCOME TO",
        highlight: "OUR SKIT",
        subtitle: "A CINEMATIC TELUGU THEATRE EXPERIENCE"
    },

    /* SCENE 1 */

    {
        type: "scene",
        title: "SCENE 01",
        highlight: "OLD GENERATION vs NEW GENERATION",
        subtitle: "THE VILLAGE MEETING PLACE",
        background: "assets/images/audio/backgrounds/village-opening.png"
    },

    /* RAMARAO */

    {
        type: "intro",
        character: "RAMARAO",
        realName: "Ch.Pardha Saradhi",
        title: "THE VOICE OF TRADITION",
        photo: "assets/images/ramarao.jpeg",
        description: "The respected village grandfather"
    },

    {
        type: "visual",
        character: "RAMARAO",
        title: "A GRANDFATHER'S QUESTION",
        description: "A traditional village elder notices Chintu is totally in his mobile phone and asks him to bring water.",
        background: "assets/images/audio/backgrounds/rachabanda-meeting.png",
        visual: "📱"
    },

    /* CHINTU */

    {
        type: "intro",
        character: "CHINTU",
        realName: "V.Harshith",
        title: "THE SOCIAL MEDIA STAR",
        photo: "assets/images/chintu.jpeg",
        description: "A youngster fascinated by trending reels"
    },

    {
        type: "visual",
        character: "CHINTU",
        title: "THE WORLD OF REELS",
        description: "Trending videos, dance challenges, social media and the dream of reaching one million views.",
        background: "assets/images/audio/backgrounds/mobile-gaming-reels.png",
        visual: "▶"
    },

    /* SURI BABU */

    {
        type: "intro",
        character: "SURI BABU",
        realName: "",
        title: "THE DISCIPLINED FATHER",
        photo: "",
        description: "A father who values education, employment and marks"
    },

    {
        type: "visual",
        character: "SURI BABU",
        title: "THE GENERATION GAP",
        description: "Traditional ideas about education, graduation and bank jobs compared with modern mobile gaming.",
        background: "assets/images/audio/backgrounds/elders-vs-youth.png",
        visual: "📚"
    },

    /* BUNNY */

    {
        type: "intro",
        character: "BUNNY",
        realName: "Bheswanth",
        title: "THE ESPORTS PLAYER",
        photo: "assets/images/bunny.jpeg",
        description: "An online gamer who sees gaming as a competition"
    },

    {
        type: "visual",
        character: "BUNNY",
        title: "BEYOND GAMING",
        description: "An esports tournament, competitive gaming and prize money.",
        background: "assets/images/audio/backgrounds/mobile-gaming-reels.png",
        visual: "🎮"
    },

    /* SUBBAYYA */

    {
        type: "intro",
        character: "SUBBAYYA",
        realName: "Vijesh",
        title: "THE VILLAGE TRADITIONALIST",
        photo: "assets/images/subayya.jpeg",
        description: "A village elder who believes in traditional methods"
    },

    {
        type: "visual",
        character: "SUBBAYYA",
        title: "THE VALUE OF HARD WORK",
        description: "Traditional farming, ploughing fields and the importance of physical effort.",
        background: "assets/images/audio/backgrounds/traditional-farming.png",
        visual: "🌾"
    },

    /* MANOJ */

    {
        type: "intro",
        character: "MANOJ",
        realName: "Viswas",
        title: "THE AGRI-TECH INNOVATOR",
        photo: "",
        description: "An agriculture graduate interested in modern farming"
    },

    {
        type: "visual",
        character: "MANOJ",
        title: "FARMING MEETS TECHNOLOGY",
        description: "Agricultural drones spraying crops and modern methods that can reduce costs and improve yields.",
        background: "assets/images/audio/backgrounds/modern-drone-farming.png",
        visual: "🚁"
    },

    /* GOVINDU */

    {
        type: "intro",
        character: "GOVINDU",
        realName: "T.Pavan",
        title: "THE TRADITIONAL FARMER",
        photo: "assets/images/govindu.jpeg",
        description: "A farmer with years of practical experience"
    },

    {
        type: "visual",
        character: "GOVINDU",
        title: "THE SOUL OF THE SOIL",
        description: "Farmland, soil, crops and a traditional farmer defending his experience.",
        background: "assets/images/audio/backgrounds/traditional-farming.png",
        visual: "🌱"
    },

    /* NARAYANA */

    {
        type: "intro",
        character: "NARAYANA",
        realName: "Jaswanth",
        title: "THE OLD-TIME STORYTELLER",
        photo: "",
        description: "A friend of the village elders who remembers the old days"
    },

    {
        type: "visual",
        character: "NARAYANA",
        title: "MEMORIES OF THE PAST",
        description: "A nostalgic village atmosphere showing how life was in earlier generations.",
        background: "assets/backgrounds/village-old-memories.png",
        visual: "🕰️"
    },

    /* ARAVIND */

    {
        type: "intro",
        character: "ARAVIND",
        realName: "Chaithanya",
        title: "THE COMEDY INTERRUPTER",
        photo: "assets/images/aravind.jpeg",
        description: "The youngster who enters conversations with jokes"
    },

    {
        type: "visual",
        character: "ARAVIND",
        title: "A COMEDIC INTERRUPTION",
        description: "A humorous smartphone joke followed by the villagers laughing.",
        background: "assets/images/audio/backgrounds/village-debate.png",
        visual: "😂"
    },

    /* AKHIL */

    {
        type: "intro",
        character: "AKHIL",
        realName: "Y. Asrith",
        title: "THE YOUNG LEADER",
        photo: "assets/images/akhil.jpeg",
        description: "A confident youngster with leadership qualities and knowledge of technology"
    },

    {
        type: "visual",
        character: "AKHIL",
        title: "A NEW WAY OF THINKING",
        description: "Young people using modern technology confidently while the elders watch.",
        background: "assets/images/audio/backgrounds/youth-technology.png",
        visual: "💡"
    },

    /* CHALAPATHI */

    {
        type: "intro",
        character: "CHALAPATHI",
        realName: "P.Pavan",
        title: "THE MAN WITH THE LEDGER",
        photo: "assets/images/chalapathi.jpeg",
        description: "The powerful cooperative society president whose records become important to the village"
    },

    {
        type: "visual",
        character: "CHALAPATHI",
        title: "THE FINAL WARNING",
        description: "Online loans, credit cards and the decision to restrict the youngsters' phone use.",
        background: "assets/images/audio/backgrounds/village-debate.png",
        visual: "📵"
    },


    /* =====================================
       SCENE 2 — THE CYBER CRISIS
       ===================================== */

    {
        type: "scene",
        title: "SCENE 02",
        highlight: "THE CYBER CRISIS",
        subtitle: "WHEN THE VILLAGE FACES A DIGITAL DISASTER",
        background: "assets/images/audio/backgrounds/cyber-crisis.png"
    },

    /* RANGADU */

    {
        type: "intro",
        character: "RANGADU",
        realName: "D.Yeswanth",
        title: "THE MESSENGER",
        photo: "assets/images/rangadu.jpeg",
        description: "The village worker who carries information between generations"
    },

    {
        type: "visual",
        character: "RANGADU",
        title: "AN URGENT WARNING",
        description: "A worried village messenger runs towards the elders with shocking news.",
        visual: "🚨",
        background:"assets/images/audio/backgrounds/rangadu-emergency.png",
    },

    {
        type: "visual",
        character: "CHALAPATHI",
        title: "WHAT HAS HAPPENED?",
        description: "The cooperative society president reacts with confusion and concern.",
        visual: "❗",
        background:"assets/images/audio/backgrounds/missing-money.png", 
    },

    {
        type: "visual",
        character: "RANGADU",
        title: "₹10 LAKHS MISSING!",
        description: "A cooperative society bank account has been hacked. Farmers' money worth ten lakh rupees is missing.",
        visual: "₹"
    },

    {
        type: "visual",
        character: "RAMARAO",
        title: "A SHOCKING LOSS",
        description: "The elders worry about their pension money and the farmers' savings.",
        visual: "😟",
        background:"assets/images/audio/backgrounds/village-panic.png",
    },

    {
        type: "visual",
        character: "CHALAPATHI",
        title: "THE SUSPICIOUS MESSAGE",
        description: "A computer screen showing a suspicious message and an online account problem.",
        visual: "💻",
        background:"assets/images/audio/backgrounds/suspicious-message.png",
    },

    {
        type: "visual",
        character: "GOVINDU",
        title: "A FARMER'S DOUBLE LOSS",
        description: "Failed crops, fake seeds and the financial difficulties faced by farmers.",
        visual: "🥀",
        background:"assets/images/audio/backgrounds/farmers-double-loss.png",
    },

    {
        type: "visual",
        character: "AKHIL",
        title: "A SOLUTION THROUGH TEAMWORK",
        description: "The young leader steps forward and explains that technology and experience can solve the problem together.",
        visual: "🤝",
        background:"assets/images/audio/backgrounds/teamwork-solution.png",
    },

    {
        type: "visual",
        character: "SURI BABU",
        title: "CAN YOU REALLY DO IT?",
        description: "The father questions whether the youngsters understand banking.",
        visual: "❓",
        background:"assets/images/audio/backgrounds/generation-challenge.png",
    },

    /* VASU */

    {
        type: "intro",
        character: "VASU",
        realName: "FINNY MARCUS",
        title: "THE DIGITAL VISIONARY",
        photo: "",
        description: "A youngster with YouTube and startup ideas"
    },

    {
        type: "visual",
        character: "VASU",
        title: "THE POWER OF OLD RECORDS",
        description: "Vasu explains that Chalapathi has the old bank account records and payment details.",
        visual: "📋",
        background:"assets/images/audio/backgrounds/old-ledger.png",
    },

    {
        type: "visual",
        character: "AKHIL",
        title: "THE PLAN BEGINS",
        description: "Chalapathi is asked to bring his diary while Kiran prepares his laptop.",
        visual: "💻",
        background:"assets/images/audio/backgrounds/investigation-plan.png",
    },


    /* =====================================
       SCENE 3 — THE POWER OF TWO GENERATIONS
       ===================================== */

    {
        type: "scene",
        title: "SCENE 03",
        highlight: "THE POWER OF TWO GENERATIONS",
        subtitle: "EXPERIENCE AND TECHNOLOGY UNITED",
        background: "assets/images/audio/backgrounds/scene3-unity.png"
    },

    /* KIRAN */

    {
        type: "intro",
        character: "KIRAN",
        realName: "Y.Geethik",
        title: "THE CODING MIND",
        photo: "assets/images/kiran.jpeg",
        description: "A young app developer with a coding mindset"
    },

    {
        type: "visual",
        character: "KIRAN",
        title: "THE DIGITAL INVESTIGATION",
        description: "Kiran opens his laptop and begins examining the cooperative society account details.",
        visual: "⌨️",
        background:"assets/images/audio/backgrounds/kiran-investigation.png",
    },

    {
        type: "visual",
        character: "CHALAPATHI",
        title: "THE OLD DIARY",
        description: "Chalapathi opens his carefully maintained diary and shares the account numbers.",
        visual: "📖",
        background:"assets/images/audio/backgrounds/old-diary-records.png",
    },

    {
        type: "visual",
        character: "KIRAN",
        title: "CONNECTING THE RECORDS",
        description: "Old account records are compared with digital transaction information to identify the suspicious transfers.",
        visual: "🔍",
        background:"assets/images/audio/backgrounds/tracking-transactions.png",
    },

    {
        type: "visual",
        character: "AKHIL",
        title: "THE BANK CONNECTION",
        description: "Akhil asks Suri Babu to contact the bank manager and request an account freeze.",
        visual: "📞",
        background:"assets/images/audio/backgrounds/bank-investigation-clue.png",
    },

    {
        type: "visual",
        character: "SURI BABU",
        title: "THE IMPORTANT PHONE CALL",
        description: "Suri Babu speaks to the bank manager and requests that the affected accounts be frozen.",
        visual: "☎️",
        background:"assets/images/audio/backgrounds/digital-bank-security.png",
    },

    {
        type: "visual",
        character: "KIRAN",
        title: "THE BREAKTHROUGH",
        description: "Kiran announces that the hacker's location has been found and the information has been shared with cybercrime police.",
        visual: "📡",
        background:"assets/images/audio/backgrounds/police-investigation.png",
    },

    {
        type: "visual",
        character: "FARMERS",
        title: "₹10 LAKHS RECOVERED!",
        description: "The missing money returns to the village society account. The farmers celebrate.",
        visual: "🎉",
        background:"assets/images/audio/backgrounds/money-recovered.png",
    },

    {
        type: "visual",
        character: "MANOJ",
        title: "A NEW FARMING FUTURE",
        description: "Manoj introduces agricultural technology and government-certified seeds at affordable prices.",
        visual: "🌾",
        background:"assets/images/audio/backgrounds/farming-teamwork.png",
    },

    {
        type: "visual",
        character: "GOVINDU",
        title: "EXPERIENCE MEETS INNOVATION",
        description: "Govindu shares his forty years of farming experience with Manoj.",
        visual: "🤝",
        background:"assets/images/audio/backgrounds/teo-generations-together.png",
    },

    {
        type: "visual",
        character: "CHINTU",
        title: "CULTURE GOES DIGITAL",
        description: "Chintu plans to record traditional moral stories and share them on social media.",
        visual: "📹",
        background:"assets/images/audio/backgrounds/.png",
    },

    {
        type: "visual",
        character: "RAMARAO",
        title: "A CHANGE OF HEART",
        description: "Ramarao happily appreciates the youngsters and acknowledges the value of their technology.",
        visual: "❤️",
        background:"assets/images/audio/backgrounds/50.png",
    },

    {
        type: "visual",
        character: "SUBBAYYA",
        title: "TWO GENERATIONS, ONE VICTORY",
        description: "Subbayya explains how the experience of the old generation and the speed of the new generation work together.",
        visual: "🌟",
        background:"assets/images/audio/backgrounds/51.png",
    },

    {
        type: "visual",
        character: "ARAVIND",
        title: "THE FINAL PUNCHLINE",
        description: "Aravind delivers his humorous final line about the old diary and new IT.",
        visual: "😄",
        background:"assets/images/audio/backgrounds/52.png",
    },

    {
        type: "visual",
        character: "AKHIL",
        title: "THE FINAL MESSAGE",
        description: "Old generation experience and new generation ideas combine to create success.",
        visual: "🏆",
        background:"assets/images/audio/backgrounds/53.png",
    },


    /* ENDING */

    {
        type: "ending",
        title: "THE OLD AND NEW GENERATION",
        highlight: "కలిస్తే యువతరం!",
        subtitle: "OLD GENERATION EXPERIENCE + NEW GENERATION IDEAS",
        description: "All fourteen characters come together for the final group photograph."
    }

];
segments.forEach((slide, index) => {
    let label = "";

    if (slide.type === "scene") {
        label = `${slide.title} - ${slide.highlight}`;
    } else if (slide.type === "intro") {
        label = `${slide.character} - INTRODUCTION`;
    } else {
        label = slide.title || slide.character || `Slide ${index + 1}`;
    }

    const option = document.createElement("option");
    option.value = index;
    option.textContent = `SLIDE ${index + 1} - ${label}`;

    slideNavigator.appendChild(option);
});

slideNavigator.addEventListener("change", () => {
    if (slideNavigator.value !== "") {
        showSlide(Number(slideNavigator.value));
    }
});


/* =========================================
   ANIMATION CONTROL
   ========================================= */

function stopCurrentAnimations() {

    if (typingTimer !== null) {
        clearInterval(typingTimer);
        typingTimer = null;
    }

    animationTimers.forEach(timer => {
        clearTimeout(timer);
    });

    animationTimers = [];
}


function addAnimationTimer(callback, delay) {

    const timer = setTimeout(callback, delay);

    animationTimers.push(timer);

    return timer;
}


/* =========================================
   CONTROL BUTTONS
   ========================================= */

function updateControls() {

    previousBtn.disabled = currentSlide === 0;

    nextBtn.disabled =
        currentSlide === segments.length - 1;

    slideCount.textContent =
        String(currentSlide + 1).padStart(2, "0") +
        " / " +
        String(segments.length).padStart(2, "0");
}


/* =========================================
   CHARACTER INTRODUCTION ENGINE
   ========================================= */

function displayIntro(slide) {

    const characterClass = slide.character
        .toLowerCase()
        .replace(/\s+/g, "");

    content.innerHTML = `

        <div class="intro ${characterClass}-intro">

            <div class="intro-background"
                 style="background-image: url('${slide.photo || ""}')">
            </div>

            <div class="intro-overlay"></div>

            <div class="intro-content">

                <div class="akhil-top-label">
                    CHARACTER IDENTIFIED
                </div>

                <div class="real-name" id="realName"></div>

                <h1 class="character-name" id="characterName">
                    ${slide.character}
                </h1>

                <div class="character-title" id="characterTitle">
                    ${slide.title}
                </div>

                <p class="character-description">
                    ${slide.description || ""}
                </p>

            </div>

        </div>

    `;

    const realNameElement =
        document.getElementById("realName");

    const characterNameElement =
        document.getElementById("characterName");

    const characterTitleElement =
        document.getElementById("characterTitle");

    characterNameElement.style.opacity = "0";

    characterTitleElement.style.opacity = "0";

    const name = slide.realName || "";

    let index = 0;


    function revealCharacter() {

        addAnimationTimer(() => {

            characterNameElement.classList.add("reveal-name");

            characterNameElement.style.opacity = "1";

        }, 500);


        addAnimationTimer(() => {

            characterTitleElement.classList.add("reveal-title");

            characterTitleElement.style.opacity = "1";

        }, 1300);

    }


    if (name.length === 0) {

        revealCharacter();

    } else {

        typingTimer = setInterval(() => {

            realNameElement.textContent += name[index];

            index++;

            if (index >= name.length) {

                clearInterval(typingTimer);

                typingTimer = null;

                revealCharacter();

            }

        }, 100);

    }

}


/* =========================================
   SCENE TITLE ENGINE
   ========================================= */

function displayTitleScreen(slide) {

    const backgroundStyle = slide.background
        ? `
            background-image:
            linear-gradient(
                rgba(0, 0, 0, 0.55),
                rgba(0, 0, 0, 0.75)
            ),
            url('${slide.background}');
        `
        : "";


    content.innerHTML = `

        <div class="title-screen"
             style="${backgroundStyle}">

            <p class="eyebrow">

                ${slide.type === "scene"
                    ? "THE STORY CONTINUES"
                    : "A CINEMATIC EXPERIENCE"}

            </p>

            <h1>

                ${slide.title}

                <span>${slide.highlight}</span>

            </h1>

            <p class="subtitle">
                ${slide.subtitle}
            </p>

            ${slide.description
                ? `<p class="segment-note">${slide.description}</p>`
                : ""}

        </div>

    `;

}


/* =========================================
   DIALOGUE VISUAL ENGINE
   ========================================= */

function displayVisual(slide) {

    const text = (
        slide.title + " " + slide.description
    ).toLowerCase();


    let theme = "village";


    if (
        /drone|technology|digital|laptop|computer|hacker|account|bank|records|coding|transaction|message|cyber|phone/.test(text)
    ) {

        theme = "digital";

    }


    if (
        /farm|soil|crop|seed|farmer|agriculture|fields/.test(text)
    ) {

        theme = "farming";

    }


    if (
        /joke|comedy|humorous|laugh|punchline/.test(text)
    ) {

        theme = "comedy";

    }


    if (
        /victory|recovered|celebrate|teamwork|generation|united|together/.test(text)
    ) {

        theme = "victory";

    }


    const backgroundStyle = slide.background
        ? `
            background-image:
            linear-gradient(
                rgba(3, 5, 15, 0.58),
                rgba(3, 5, 15, 0.72)
            ),
            url('${slide.background}');
        `
        : "";


    content.innerHTML = `

        <div class="visual-stage theme-${theme} ${slide.character === "RANGADU" && slide.title === "URGENT NEWS!" ? "rangadu-arrival" : ""} ${slide.title === "₹10 LAKHS MISSING!" ? "money-crisis" : ""}"
             style="${backgroundStyle}">

            <div class="visual-grid"></div>

            <div class="visual-orb orb-one"></div>

            <div class="visual-orb orb-two"></div>


            <div class="visual-topline">
                A CINEMATIC SKIT EXPERIENCE
            </div>


            <div class="visual-main">

                <div class="visual-symbol">
                    ${slide.visual || "✦"}
                </div>

                <div class="visual-line"></div>

                <h1 class="visual-heading">
                    ${slide.title}
                </h1>

                <p class="visual-description">
                    ${slide.description}
                </p>

                <div class="visual-character">
                    ${slide.character || ""}
                </div>

            </div>


            <div class="visual-bottomline">
                SCENE VISUAL • ${String(currentSlide + 1).padStart(2, "0")}
            </div>

        </div>

    `;

}


/* =========================================
   MAIN DISPLAY ENGINE
   ========================================= */

function showSlide(index) {

    if (index < 0 || index >= segments.length) {
        return;
    }

    stopCurrentAnimations();

    currentSlide = index;
    slideNavigator.value = currentSlide;

    const slide = segments[currentSlide];


    if (
        slide.type === "welcome" ||
        slide.type === "scene" ||
        slide.type === "ending"
    ) {

        displayTitleScreen(slide);

function displayTitleScreen(slide) {

    const isSceneTwo = slide.title === "SCENE 02";

    const backgroundStyle = slide.background
        ? `
            background-image:
            linear-gradient(
                rgba(0, 0, 0, ${isSceneTwo ? "0.25" : "0.55"}),
                rgba(0, 0, 0, ${isSceneTwo ? "0.55" : "0.75"})
            ),
            url('${slide.background}');
        `
        : "";

    content.innerHTML = `

        <div class="title-screen ${isSceneTwo ? "cyber-title-screen" : ""}"
             style="${backgroundStyle}">

            ${isSceneTwo ? '<div class="cyber-flash"></div>' : ""}

            <div class="title-content">

                <p class="eyebrow">
                    ${isSceneTwo ? "⚠ DIGITAL EMERGENCY DETECTED ⚠" :
                    slide.type === "scene" ? "THE STORY CONTINUES" :
                    "A CINEMATIC EXPERIENCE"}
                </p>

                <h1 class="${isSceneTwo ? "cyber-main-title" : ""}">

                    ${slide.title}

                    <span class="${isSceneTwo ? "cyber-highlight" : ""}">
                        ${slide.highlight}
                    </span>

                </h1>

                <p class="subtitle">
                    ${slide.subtitle}
                </p>

                ${slide.description
                    ? `<p class="segment-note">${slide.description}</p>`
                    : ""}

            </div>

            ${isSceneTwo ? '<div class="cyber-scanline"></div>' : ""}

        </div>

    `;

}


    }

    else if (slide.type === "intro") {

        displayIntro(slide);

    }

    else if (slide.type === "visual") {

        displayVisual(slide);

    }


    updateControls();

}


/* =========================================
   NAVIGATION
   ========================================= */

function nextSlide() {

    if (currentSlide < segments.length - 1) {

        showSlide(currentSlide + 1);

    }

}


function previousSlide() {

    if (currentSlide > 0) {

        showSlide(currentSlide - 1);

    }

}


function replaySlide() {

    showSlide(currentSlide);

}


nextBtn.addEventListener("click", nextSlide);

previousBtn.addEventListener("click", previousSlide);

replayBtn.addEventListener("click", replaySlide);


/* =========================================
   FULL SCREEN
   ========================================= */

fullscreenBtn.addEventListener("click", async () => {

    const screen = document.getElementById("screen");

    try {

        if (!document.fullscreenElement) {

            await screen.requestFullscreen();

        } else {

            await document.exitFullscreen();

        }

    } catch (error) {

        console.error("Fullscreen error:", error);

    }

});


/* =========================================
   KEYBOARD CONTROLS
   ========================================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        event.preventDefault();

        nextSlide();

    }


    if (event.key === "ArrowLeft") {

        event.preventDefault();

        previousSlide();

    }


    if (
        event.code === "Space" &&
        !["BUTTON", "INPUT", "TEXTAREA"].includes(
            document.activeElement.tagName
        )
    ) {

        event.preventDefault();

        nextSlide();

    }

});


/* =========================================
   START PRESENTATION
   ========================================= */

showSlide(0);
