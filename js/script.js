
/*Funktion der får sektionen med højtaleren til 
at skifte mellem den våde og tørre version*/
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



// Skift mellem højtalerens farver grøn, beige, lyserød og lills. 
const produktHoejtaler = document.querySelector('#produkt-hoejtaler');
const produktFarver = document.querySelectorAll('.produkt-farve');

produktFarver.forEach(function(knap) {
    knap.addEventListener('click', function() {

        produktFarver.forEach(function(farve) {
            farve.classList.remove('valgt');
        });

        produktHoejtaler.src = knap.dataset.billede;
        produktHoejtaler.alt = knap.dataset.alt;

        knap.classList.add('valgt');
    });
});



// Lyt efter tryk på søgknap, hvorefter søgefelt kommer frem.
const soegeKnap = document.querySelector('#soege-knap');
const soegefelt = document.querySelector('#soegefelt');

soegeKnap.addEventListener('click', function() {
    soegefelt.classList.toggle('aktiv');
});

console.log("JavaScript er indlæst");



// Burger menu, lyt efter tryk på burger 
const burgerKnap = document.querySelector('#burger-knap');
const navLinks = document.querySelector('.nav-links');

burgerKnap.addEventListener('click', function() {
    navLinks.classList.toggle('aktiv');
});