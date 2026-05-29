
export function addCharacters() {
    const formHTML = document.getElementById("add-character-form")

    formHTML.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("addName").value.trim();
        const img = document.getElementById("addUrl").value.trim();
        const status = document.getElementById("addStatus").value;
        const species = document.getElementById("addSpecies").value.trim();

        if (name === "" || img === "" || status === "" || species === "") {
            alert("empety")
        } else {
            const container = document.getElementById("characters-container");
            const nuevoId = "creado_" + Date.now();
            console.log("hola")
            let newCharacter = `
                <article class="card" id="${nuevoId}">
                    <div class="${status}">
                        <img
                            src="${img}"
                            alt="${name}"
                        >

                        <div class="card-body">
                            <h3 class="name">${name + "(NEW)"}</h3>
                            <p>
                                <strong>Status:</strong>
                                <span class="status">${status}</span>
                            </p>
                            <p>
                                <strong>Species:</strong>
                                <span class="species">${species}</span>
                            </p>
                        </div>
                        <button class="Edit" data-id="${nuevoId}">✏️</button>
                        <button class="delete" data-id="${nuevoId}">X</button>
                    </div>
                </article>
                `;
            container.innerHTML += newCharacter

            let dateSaves = JSON.parse(localStorage.getItem("newCharacters")) || {};

            dateSaves[nuevoId] = {
                name: name,
                status: status,
                species: species,
                url: img
            };

            localStorage.setItem("newCharacters", JSON.stringify(dateSaves));
            
        }

    })
}