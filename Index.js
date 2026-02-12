const animeData = [
    { name: "Attack on Titan", img: "Attack On Titan Eren Jaeger GIF.gif" },
    { name: "Jujutsu Kaisen", img: "Jujutsu Kaisen Jjk GIF.gif" },
    { name: "Demon Slayer", img: "Demonslayer Kimetsunoyaiba GIF by KonnichiwaFestival.gif" },
    { name: "One Piece", img: "One Piece GIF.gif" },
    { name: "Chainsaw Man", img: "Power Hand GIF.gif" },
    { name: "Naruto", img: "Fight Rage GIF by BANDAI NAMCO.gif" },
];

const listContainer = document.getElementById('animeList');

function getRandomTilt() {
    // Random angle between -15 and 15 degrees
    return Math.floor(Math.random() * 30) - 15;
}

function renderList() {
    listContainer.innerHTML = '';

    animeData.forEach((anime, index) => {
        const item = document.createElement('li');
        item.classList.add('anime-item');

        // Create Text
        const textSpan = document.createElement('span');
        textSpan.textContent = anime.name;
        item.appendChild(textSpan);

        // Create Media Popup
        const popup = document.createElement('div');
        popup.classList.add('popup-media');

        // Determine Position Class: 0->Left, 1->Right, 2->Top
        const posType = index % 3;
        if (posType === 0) popup.classList.add('pos-left');
        else if (posType === 1) popup.classList.add('pos-right');
        else popup.classList.add('pos-top');

        // Note: For real video, use <video loop muted autoplay src="...">
        const img = document.createElement('img');
        img.src = anime.img;
        img.alt = anime.name;
        popup.appendChild(img);

        // Apply Random Tilt
        // We set a custom property so CSS can use it in the transform
        const tilt = getRandomTilt();
        popup.style.setProperty('--tilt-angle', `${tilt}deg`);

        item.appendChild(popup);
        listContainer.appendChild(item);
    });
}

// Initial Render
renderList();
