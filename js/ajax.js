const API_KEY = 'f8e5dd0237be4995a5954bbf2a4e827d';
const GAME_SLUG = 'the-witcher-3-wild-hunt';

async function loadCover() {
    const container = document.getElementById('cover-container');
    
    try {
        const response = await fetch(`https://api.rawg.io/api/games/${GAME_SLUG}?key=${API_KEY}`);
        const data = await response.json();

        const imageUrl = data.background_image;

        container.innerHTML = `
            <img src="${imageUrl}" 
                 class="img-fluid shadow-lg rounded cover-border" 
                 alt="Wiedźmin 3 Okładka" 
                 style="max-width: 400px;">
        `;
    } catch (error) {
        console.error('Błąd AJAX:', error);
        container.innerHTML = '<p class="text-danger">Nie udało się załadować okładki.</p>';
    }
}
window.onload = loadCover;