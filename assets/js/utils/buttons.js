export function btnfun() {

    document.body.addEventListener("click", (event) => {
        let personajeID = event.target.dataset.id;
        let personajeEdit = document.getElementById(personajeID);
        if(event.target.classList.contains("Edit")) {
            let status1 = personajeEdit.querySelector("article > div");
            let speciesEdit = personajeEdit.querySelector(".species");
            let nameEdit = personajeEdit.querySelector(".name");
            let statusEdit = personajeEdit.querySelector(".status");


            if (speciesEdit.contentEditable === "true") {

                let newStatus = statusEdit.textContent.trim();
                let newName = nameEdit.textContent.trim();
                let newSpecies = speciesEdit.textContent.trim();

                status1.classList.remove("Alive", "Dead", "unknown")
                status1.classList.add(newStatus)

                nameEdit.contentEditable = "false";
                statusEdit.contentEditable = "false";
                speciesEdit.contentEditable = "false";
                event.target.textContent = "✏️";

                let dateSaves = JSON.parse(localStorage.getItem("myEdits")) || {};

                dateSaves[personajeID] = {
                    name: newName,
                    status: newStatus,
                    species: newSpecies
                };

                localStorage.setItem("myEdits", JSON.stringify(dateSaves));
            } else {
                statusEdit.contentEditable = "true"
                nameEdit.contentEditable = "true"
                speciesEdit.contentEditable = "true"

                event.target.textContent = "💾";
            } 
        }

        if (event.target.classList.contains("delete")) {
            personajeEdit.classList.remove("card")
            personajeEdit.classList.add("removed")

            let newClass = personajeEdit.className;

            try {
                let dateSaves = {};
                try {
                    dateSaves = JSON.parse(localStorage.getItem("deleted")) || {};
                } catch (e) {
                    console.warn("Datos previos corruptos en deleted, creando nuevo objeto.");
                }
                
                dateSaves[personajeID] = {
                    class: newClass,
                };

                localStorage.setItem("deleted", JSON.stringify(dateSaves));
            } catch (error) {
                console.error("Error al guardar en localStorage: ", error);
            }
        }
    });

};