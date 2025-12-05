emailjs.init("SOkeWe8p8enm78QCA");

function envoyerEmail() {
    emailjs.send("service_ndi-gloire", "template_ndi-gloire", {
        nom: document.getElementById("nom").value,
        prenom: document.getElementById("prenom").value,
        email: document.getElementById("email").value,
        sujet: document.getElementById("sujet").value,
        message: document.getElementById("message").value
    })
    .then(() => {
        customAlert(
            "Email envoyé avec succès !",
            "https://cdn-icons-png.flaticon.com/512/845/845646.png"
        );
    })
    .catch((error) => {
        console.error(error);
        customAlert(
            "Erreur lors de l'envoi de l'email.",
            "https://cdn-icons-png.flaticon.com/512/463/463612.png"
        );
    });
}

// Custom Alert
function customAlert(message, imageURL) {
    document.getElementById("alertText").textContent = message;
    document.getElementById("alertImg").src = imageURL;
    document.getElementById("myAlert").style.display = "flex";
}

function closeAlert() {
    document.getElementById("myAlert").style.display = "none";
}

// Popup générique
function maPopup() {
    customAlert(
        "Erreur : champs non rempli correctement !",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG5dZ-EVeYczyIaRvm3BuP3atj4xw8A9-vGg&s"
    );
}

// Validation Formulaire
document.getElementById("form").addEventListener("submit", function(e) {

    if (!this.checkValidity()) {
        e.preventDefault();

        if (email.validity.valueMissing ||
            message.validity.valueMissing ||
            nom.validity.valueMissing ||
            prenom.validity.valueMissing ||
            sujet.validity.valueMissing) {

            customAlert(
                "Erreur : Un ou plusieurs champs sont vides !",
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG5dZ-EVeYczyIaRvm3BuP3atj4xw8A9-vGg&s"
            );

        } else if (email.validity.typeMismatch) {

            customAlert(
                "Erreur : Le mail n'est pas sous le bon format",
                "https://toutelatele.ouest-france.fr/IMG/logo/12coups-tf1-20251104.jpg?1762252295"
            );

        } else if (message.validity.tooShort) {

            customAlert(
                "Erreur : Le message doit contenir au moins 5 caractères !",
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdLIqY0ORa_TWJq4QZ-rB33Pi5Yp6NxWDBEA&s"
            );

        } else {

            customAlert(
                "Erreur : Il y a un problème avec le formulaire !",
                "https://assets.diverto.tv/media/jean-luc-reichmann-dans-les-12-coups-de-midi-ce-28-juin-2025.jpg?w=800&h=418&fit=crop&fm=webp&s=b4eec84f7241d45938b574fc729b4b71"
            );

        }

    } else {

        if (prenom.value.toLowerCase().replace("-", "").replace(" ", "") === "jeanluc"
            && nom.value.toLowerCase() === "reichmann") {

            e.preventDefault();
            customAlert(
                "Félicitations Jean-Luc Reichmann ! Vous êtes le maître de midi incontesté !",
                "../img/WhatsApp Image 2025-12-04 at 23.05.16.jpeg"
            );

        } else if (
            prenom.value.toLowerCase().replace("-", "").replace(" ", "") === "jeanluc"
            || nom.value.toLowerCase() === "reichmann"
        ) {

            e.preventDefault();
            customAlert(
                "Pas d'imposteurs chez Jean-Luc Reichmann ! Veuillez remplir le formulaire correctement.",
                "../img/jeanluc_bis.jpeg"
            );

        } else {

            e.preventDefault();
            customAlert(
                "Merci " + prenom.value + " " + nom.value + " pour votre message !",
                "../img/WhatsApp Image 2025-12-04 at 23.05.16(4).jpeg"
            );
            envoyerEmail();
        }
    }
});

// Icônes de validation dynamique
const fields = ["nom", "prenom", "email", "sujet", "message"];

fields.forEach(fieldId => {
    const field = document.getElementById(fieldId);
    field.addEventListener("input", validateField);
});

function validateField(e) {
    const field = e.target;

    let existingIcon = field.nextElementSibling;
    if (existingIcon && existingIcon.classList.contains("icon")) {
        existingIcon.remove();
    }

    if (field.value.trim() === "") return;

    let isValid = false;

    if (field.id === "email") {
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
    } else if (field.id === "sujet" || field.id === "message") {
        isValid = field.value.length >= 5;
    } else {
        isValid = field.value.length > 0;
    }

    const img = document.createElement("img");
    img.className = "icon";
    img.src = isValid ? "../img/etoile_verte.png" : "../img/etoile_rouge.png";
    img.style.width = "40px";
    img.style.marginLeft = "10px";
    img.style.marginBottom = "20px";
    img.style.verticalAlign = "middle";

    field.insertAdjacentElement("afterend", img);
}
