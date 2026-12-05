const articles = [
    {
        title: "6 Violin Techniques You Should Practice Every Day",
        author: "ViolinClass",
        date: "June 10, 2024",
        description: "Focuses on slow long tones, son filé, even bow speed, and body awareness during daily practice.",
        page: "ViolinClass",
        link: "https://www.violinclass.co/episodes/47",
        tag: "Technique"
    },
    {
        title: "10 String Instrument Maintenance Tips for Beginning Students",
        author: "Summerhays Music",
        date: "September 9, 2024",
        description: "Covers humidity control, wiping rosin dust, loosening the bow after playing, and string replacement.",
        page: "Summerhays Music",
        link: "https://www.summerhaysmusic.com/blogs/summerhaysnotes/string-maintenance-tips",
        tag: "Care & Setup"
    },
    {
        title: "Be a Better String Player: Relaxation",
        author: "Lara St. John",
        date: "August 2013",
        description: "Highlights why practicing without tension in shoulders, arms, and hands is essential for stage performance.",
        page: "Strings Magazine",
        link: "https://stringsmagazine.com/be-a-better-string-player-relaxation/",
        tag: "Technique"
    },
    {
        title: "How to Hold a Violin: Step-by-Step Guide",
        author: "Julia Termeer",
        date: "March 14, 2024",
        description: "Covers proper posture, shoulder rest setup, and balancing the violin comfortably without neck tension.",
        page: "Violinspiration",
        link: "https://violinspiration.com/how-to-hold-a-violin/",
        tag: "Getting Started"
    },
    {
        title: "How to Tune a Violin: A Complete Guide for Beginners and Beyond",
        author: "Shar Music",
        date: "October 9, 2026",
        description: "Explains G-D-A-E tuning, safe peg vs fine-tuner adjustments, and how to avoid chromatic tuner traps.",
        page: "Shar Music",
        link: "https://www.sharmusic.com/blogs/all/how-to-tune-a-violin-a-complete-guide-for-beginners-and-beyond",
        tag: "Care & Setup"
    },
    {
        title: "Learn to Develop a More Natural-Feeling Bow Hold",
        author: "Strings Magazine",
        date: "N/A",
        description: "Guides beginners through a relaxed hand-drop and thumb-curl method for flexible bow control.",
        page: "Strings Magazine",
        link: "https://stringsmagazine.com/learn-to-develop-a-more-natural-feeling-bow-hold/",
        tag: "Technique"
    },
    {
        title: "How to Maintain a Violin? A Practical Care Guide",
        author: "Elida Violins",
        date: "October 30, 2026",
        description: "Covers daily wiping, loosening the bow after playing, humidity targets, and when to visit a luthier.",
        page: "Elida Violins",
        link: "https://elidaviolins.co.uk/blogs/news/how-to-maintain-a-violin",
        tag: "Care & Setup"
    },
    {
        title: "Free Violin Sheet Music for Beginners (PDF Downloads)",
        author: "MOOZ",
        date: "September 30, 2026",
        description: "Pairs beginner-friendly tunes with tips on reading treble clef, finger numbers, and practicing slowly.",
        page: "MOOZ",
        link: "https://mooz.pro/blog/free-violin-sheet-music-for-beginners-pdf-downloads",
        tag: "Sheet Music & Theory"
    },
    {
        title: "How to Read Violin Sheet Music",
        author: "Shar Music",
        date: "October 20, 2026",
        description: "Covers finger numbers, low vs. high second finger placement, bow markings, and basic time signatures.",
        page: "Shar Music",
        link: "https://www.sharmusic.com/blogs/all/how-to-read-violin-sheet-music",
        tag: "Sheet Music & Theory"
    },
    {
        title: "Beginner Violin Tips: What Every New String Player Should Know",
        author: "Tunelark",
        date: "May 18, 2026",
        description: "Covers shoulder rest setup, balanced posture, open-string warmups, and short daily practice habits.",
        page: "Tunelark",
        link: "https://www.tunelark.com/blog/beginner-violin-tips/",
        tag: "Getting Started"
    },
    {
        title: "7 Violin Bow Hold Exercises for a Relaxed and Flexible Bow Hand",
        author: "Violin Lounge",
        date: "June 22, 2022",
        description: "Uses finger-tap, bridge, and frog-to-tip drills to build a flexible bow grip without tension.",
        page: "Violin Lounge",
        link: "https://www.violinlounge.com/blog/how-to-hold-a-violin-bow-3-easy-steps-and-5-bowing-exercises",
        tag: "Technique"
    },
    {
        title: "Mastering the Art of Holding a Violin for Beginners",
        author: "Dior Violin",
        date: "July 23, 2026",
        description: "Walks through collarbone support, curved left-hand fingers, and avoiding jaw or shoulder strain.",
        page: "Dior Violin",
        link: "https://www.diorviolin.com/post/mastering-the-art-of-holding-a-violin-for-beginners",
        tag: "Getting Started"
    },
    {
        title: "Violin rosin – a practical guide",
        author: "Corilon Violins",
        date: "N/A",
        description: "Explains how often to apply rosin as a beginner, how to avoid dust buildup, and safe cloth wiping.",
        page: "Corilon Violins",
        link: "https://www.corilon.com/us/library/practical-issues/violin-rosin-guide",
        tag: "Care & Setup"
    },
    {
        title: "Violin Scales: Where to Start and How to Practice",
        author: "Shar Music",
        date: "October 29, 2026",
        description: "Introduces one-octave G, D, and A major fingerings and low vs. high second finger patterns.",
        page: "Shar Music",
        link: "https://www.sharmusic.com/blogs/all/violin-scales-where-to-start-which-to-learn-first-and-how-to-practice",
        tag: "Sheet Music & Theory"
    }
];

// title
// author
// date
// description
// page 
// link
// tag

const articlesContainer = document.querySelector("#displayed-articles");
const filterButtons = document.querySelectorAll(".filter button")


articles.forEach(displayArticle)


function displayArticle(article) {
    const articleCard = `<a target="_blank" href="${article.link}">
        <article>
            <h3>→ ${article.title}</h3>
            <p><span>Author: </span>${article.author}</p>
            <p><span>Date: </span>${article.date}</p>
            <p><span>Summary: </span>${article.description}</p>
            <p><span>Page: </span>${article.page}</p>
            <p class="tags">${article.tag}</p>
        </article>
    </a>`
    articlesContainer.innerHTML += articleCard
}


// = ========== Filters =============================

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        articlesContainer.innerHTML = "";
        activeFilter(button)
        const filter = selectFilter(button.textContent.trim().toLowerCase())
        if (filter == "all") {
            articles.forEach(displayArticle);
            return;
        }
        filter.forEach(displayArticle);
    });
})


function selectFilter(buttonContent) {
    switch (buttonContent) {
        case "technique":
            return articles.filter((article) => article.tag == "Technique");
        case "care - setup":
            return articles.filter((article) => article.tag == "Care & Setup");
        case "beginners":
            return articles.filter((article) => article.tag == "Getting Started");
        case "sheet music - theory":
            return articles.filter((article) => article.tag == "Sheet Music & Theory");
        default:
            return "all";
    }
}



function activeFilter(activeButton){
    activeButton.classList.add("filter-active")
    filterButtons.forEach(button => {
        if(button != activeButton){
            button.classList.remove("filter-active");
        }
    })
}

// Care & Setup
// Getting Started
// Sheet Music & Theory


// technique
// careSetup
// beginners
// sheetTheory
