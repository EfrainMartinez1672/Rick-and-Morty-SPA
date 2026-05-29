import { loadHTML } from '../utils/helpers.js';
import { getInfo } from '../services/api.js'; // CAMBIO 1: Importas tu nueva función
import { characterCard } from '../components/characterCard.js';

/**
 * Renderiza Home
 */
export async function renderHome() {
    const content = document.getElementById('content');
    content.innerHTML = await loadHTML('./assets/js/views/home.html');
    
    const container = document.getElementById('characters-container');
    
    // CAMBIO 2: Llamas a getInfo pidiéndole específicamente los personajes
    const characters = await getInfo('character'); 
    
    container.innerHTML = characters
        .map(character => characterCard(character))
        .join('');

    // --- A PARTIR DE AQUÍ TU CÓDIGO ES EXACTAMENTE EL MISMO ---
    let edits = JSON.parse(localStorage.getItem("myEdits"));
    let newCharacter = JSON.parse(localStorage.getItem("newCharacters"));
    let deleted = JSON.parse(localStorage.getItem("deleted"));

    if (newCharacter) {
        for (let id in newCharacter) {
            let name = newCharacter[id].name
            let species = newCharacter[id].species
            let status = newCharacter[id].status
            let img = newCharacter[id].url

            let newCharacters = `
                <article class="card" id="${id}">
                    <div class="${status}">
                        <img
                            src="${img}"
                            alt="${name}"
                        >

                        <div class="card-body">
                            <h3 class="name">${name}</h3>
                            <p>
                                <strong>Status:</strong>
                                <span class="status">${status}</span>
                            </p>
                            <p>
                                <strong>Species:</strong>
                                <span class="species">${species}</span>
                            </p>
                        </div>
                        <button class="Edit" data-id="${id}">✏️</button>
                        <button class="delete" data-id="${id}">X</button> 
                    </div>
                </article>
                `;
            container.innerHTML += newCharacters
        }
    }

    if (edits) {
        for (let id in edits) {
            let cardEdit = document.getElementById(id);

            if (cardEdit) {
                cardEdit.querySelector(".name").textContent = edits[id].name;
                cardEdit.querySelector(".status").textContent = edits[id].status;
                cardEdit.querySelector(".species").textContent = edits[id].species;

                let containerStatus = cardEdit.querySelector("article > div");

                if (containerStatus) {
                    containerStatus.classList.remove("Alive", "Dead", "unknown");
                    containerStatus.classList.add(edits[id].status);
                }
            }
        }
    }

    if (deleted) {
        for (let X in deleted) {
            let cardDeleted = document.getElementById(X)

            if (cardDeleted) {
                cardDeleted.classList.remove("card");
                cardDeleted.classList.add("removed");
            }
        }
    }
}