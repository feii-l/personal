const response = await fetch(new URL("./favorites.json", import.meta.url));
const favs = await response.json();
console.log("Favs:", favs);

const favsBox = document.querySelector(".favs");

const sections = [
    {category: "music", heading: "🎵 Music"},
    {category: "movies", heading: "🎬 Movies"},
];

for (const section of sections) {
    favsBox.innerHTML += `<h3>${section.heading}</h3>`;
    const items = favs.filter(f => f.category === section.category);
    for (const fav of items) {
    favsBox.innerHTML += `
    <article>
        <h4>${fav.title}</h4>
        <p>${fav.rating}/10</p>
        <p>${fav.review}</p>
    </article>`;
    }
}
