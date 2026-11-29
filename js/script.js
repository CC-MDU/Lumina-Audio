
/*Funktion der får sektionen med højtaleren til 
at skifte mellem den våde og tørre version*/

console.log("JavaScript er indlæst");

function skiftvaad() {
    document.querySelector('.toer-sektion').classList.remove('aktiv');
    document.querySelector('.vaad-sektion').classList.add('aktiv');
}

function skifttoer() {
    document.querySelector('.vaad-sektion').classList.remove('aktiv');
    document.querySelector('.toer-sektion').classList.add('aktiv');
}

// Skift mellem højtalerens lysfarver
const lysHoejtaler = document.querySelector('#lys-hoejtaler');
const farveValg = document.querySelectorAll('.farve-valg');

farveValg.forEach(function(knap) {
    knap.addEventListener('click', function() {

        // Tjekker om farven allerede er valgt
        if (knap.classList.contains('valgt')) {
            lysHoejtaler.src = 'img/beigespeaker.svg';
            knap.classList.remove('valgt');
        } else {

            // Fjerner valgt-status fra alle farver
            farveValg.forEach(function(farve) {
                farve.classList.remove('valgt');
            });

            // Skifter til den valgte højtalerfarve
            lysHoejtaler.src = knap.dataset.billede;
            knap.classList.add('valgt');
        }
    });
});

// Starter app-sektionen på kort 2
window.addEventListener('load', function() {
    const appSektion = document.querySelector('.app-sektion');
    const kortTo = document.querySelector('#kort-to');

    appSektion.scrollLeft = kortTo.offsetLeft - appSektion.offsetLeft;
});