const articleContainer = document.querySelector(".article-desktop-layout");

const articlesDisplayed = [
    {
        title:"Practice Deliberate Lessons",
        author:"Bulletproof Musician - Noa Kageyama",
        date:"July 5, 2020",
        image:"images/article-deliberate-lesson.webp",
        alt:"orchesta conductor leading performance",
        credits:'<span class="credits">Photo by Jonas Baumann on <a target="_blank" href="https://www.pexels.com/photo/dynamic-orchestra-conductor-leading-performance-32545976/">Pexels</a>.</span>', 
        summary:"Read or listen to an interview with Jason Haaheim and learn how recording your lessons can improve your learning.",
        url:"https://bulletproofmusician.com/jason-haaheim-on-deliberate-lessons-and-how-to-become-a-better-teacher-to-yourself/"
    },
    {
        title:"How Much Perfectionism Do You Need to Succeed?",
        author:"Bulletproof Musician - Noa Kageyama",
        date:"December 25, 2025",
        image:"images/article-perfectionism.webp",
        alt:"Girl practicing the violin",
        credits:'<span class="credits">Photo by MART  PRODUCTION on <a target="_blank" href="https://www.pexels.com/photo/close-up-photo-of-a-girl-playing-violin-8471849/">Pexels</a>.</span>', 
        summary:"Do you need to be a perfectionist in order to become a virtuoso performer? There is two ways to see the answer.",
        url:"https://bulletproofmusician.com/how-much-perfectionism-do-you-really-need-to-succeed/"
    },
    {
        title:"Violin Pieces for Beginners and Learning Methods",
        author:"The Violin Channel",
        date:"April 3, 2025",
        image:"images/article-repertoire-beginners.webp", 
        alt:"Music sheet pages",
        credits:'<span class="credits">Photo by Ralf Ruppert on <a target="_blank" href="https://www.pexels.com/photo/close-up-of-sheet-music-pages-40557805/">Pexels</a>.</span>',
        summary:"An student violin journey needs a proper repertory that teaches them to practice essential techniques and understand how to apply them.",
        url:"https://theviolinchannel.com/violin-pieces-for-beginners-essential-repertoire-and-learning-methods/"
    }
];

articlesDisplayed.forEach(article =>{
    articleContainer.innerHTML += createCards(article);
});

function createCards(article){
    let articleCard = `<article>
    <figure><img src="${article.image}" alt="${article.alt}" width="300" height="200" loading="lazy"><figcaption>${article.credits}</figcaption></figure>
    <div>
        <h2>${article.title}</h2>
        <p class="article-data">${article.author} ${article.date}</p>
        <p>${article.summary}</p>
    </div>
    <a target="_blank" href="${article.url}">Read this Article</a>
    </article>`; 

    return articleCard;
}

//<img src="" alt="">