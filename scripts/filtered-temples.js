const hamButton = document.querySelector("#menu");
const navigationBar = document.querySelector(".navigation");
const header = document.querySelector("header");

hamButton.addEventListener("click", () => {
    hamButton.classList.toggle("open");
    header.classList.toggle("open");
    navigationBar.classList.toggle("open");
    hamButton.setAttribute("aria-label", hamButton.classList.contains("open") ? "close menu":"open menu" )    
})

// Array temples

const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  {
    templeName: "Arequipa Peru",
    location: "Arequipa, Peru",
    dedicated: "2019, December, 15",
    area: 26969,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/arequipa-peru/400x250/1-55f6c59ce8f9c093a9c689067f8674335de544e2.jpeg",
  },
  {
    templeName: "Fukuoka Japan",
    location: "Fukuoka, Japan",
    dedicated: "2000, June, 11",
    area: 10700,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/fukuoka-japan/400x250/fukuoka-japan-temple-lds-306863-wallpaper.jpg",
  },
  {
    templeName: "Indianapolis Indiana",
    location: "Indiana, United States",
    dedicated: "2015, August, 23",
    area: 34000,
    imageUrl: "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/indianapolis-indiana/2018/400x250/Indianapolis-Indiana-Temple04.jpg",
  }
];

// Element Creator
function createEl(tag, className, idName){
    let element = document.createElement(tag)
    if(className) element.classList.add(className);
    if(idName) element.setAttribute("id", idName);
    return element; 
};

function createCards(temples){
    document.querySelector("#gallery-container").innerHTML = ""
    temples.forEach(temple => {
        const cardContainer = createEl("picture", "card-container", "card-container")
        const cardTitle = createEl("h2");
        const cardImage = createEl("img");
        const listContainer = createEl("ul")
        const location = createEl("li");
        const dedicated = createEl("li");
        const area = createEl("li");
        
        cardTitle.textContent = temple.templeName;
        cardImage.setAttribute("src", temple.imageUrl);
        cardImage.setAttribute("alt", temple.templeName);
        cardImage.setAttribute("loading", "lazy");
        cardImage.setAttribute("width", "400");
        cardImage.setAttribute("height", "250");
        location.innerHTML = `<span>Location:</span>  ${temple.location}`;
        dedicated.innerHTML = `<span>Dedicated:</span>  ${temple.dedicated}`;
        area.innerHTML = `<span>Size:</span>  ${temple.area}sq ft`;
        
        listContainer.appendChild(location);
        listContainer.appendChild(dedicated);
        listContainer.appendChild(area);

        cardContainer.appendChild(cardTitle);
        cardContainer.appendChild(cardImage);
        cardContainer.appendChild(listContainer);

        document.querySelector("#gallery-container").appendChild(cardContainer);
    });
};


createCards(temples)


// -------------------  Filters  ----------------------------

const homeLink = document.querySelector("#home");
const oldLink = document.querySelector("#old");
const newLink = document.querySelector("#new");
const largeLink = document.querySelector("#large");
const smallLink = document.querySelector("#small");
const filterTitle = document.querySelector("#filter-title");
const navBar = document.querySelectorAll(".navElement");

homeLink.addEventListener("click", () => {
    toggleActive(event.target);
    filterTitle.textContent = "Home";
    createCards(temples);
})

oldLink.addEventListener("click", () =>{
    toggleActive(event.target);
    let oldTemples = temples.filter(temple => parseInt(temple.dedicated.split(",")[0]) < 1900);
    filterTitle.textContent = "Old";
    createCards(oldTemples);
})

newLink.addEventListener("click", () => {
    toggleActive(event.target);
    let newTemples = temples.filter(temple => parseInt(temple.dedicated.split(",")[0]) > 2000);
    filterTitle.textContent = "New";
    createCards(newTemples);
})

largeLink.addEventListener("click", () => {
    toggleActive(event.target);
    let largeTemples = temples.filter(temple => temple.area > 90000);
    filterTitle.textContent = "Large";
    createCards(largeTemples);
})

smallLink.addEventListener("click", () => {
    toggleActive(event.target);
    let smallLink = temples.filter(temple => temple.area < 10000);
    filterTitle.textContent = "Small";
    createCards(smallLink);
})

function toggleActive(activeElement){
    navBar.forEach( element => element.classList.contains("active") && element.classList.remove("active"));
    activeElement.classList.add("active")
};