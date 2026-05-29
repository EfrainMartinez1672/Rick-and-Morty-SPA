/**
 * Character Card Component
 */

export function characterCard(character) {

    return `
        <article class="card" id="${character.id}">
            <div class="${character.status}">
                <img
                    src="${character.image}"
                    alt="${character.name}"
                >

                <div class="card-body">
                    <h3 class="name">${character.name}</h3>
                    <p>
                        <strong>Status:</strong>
                        <span class="status">${character.status}</span>
                    </p>
                    <p>
                        <strong>Species:</strong>
                        <span class="species">${character.species}</span>
                    </p>
                </div>
                <button class="Edit" data-id="${character.id}">✏️</button>
                <button class="delete" data-id="${character.id}">X</button> 
            </div>
        </article>
    `;
}
