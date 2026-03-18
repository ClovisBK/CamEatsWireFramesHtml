console.log('CamEats ready');

// CHIP ACTIVE STATE
const chips = document.querySelectorAll('.chip');

chips.forEach(function(chip){
    chip.addEventListener('click', function () {
        chips.forEach(function (c) {
            c.classList.remove('active');
        });
        this.classList.add('active');
    });
});


// CARD CLICK
const cards = document.querySelectorAll('.card');

cards.forEach(function (card) {
    card.addEventListener('click', function() {
        window.location.href = 'details.html';
    });
});


// OVERLAY JS
const overlay = document.getElementById('overlay');
const backdrop = document.getElementById("backdrop");
const hamburgerBtn = document.getElementById('hamburgerBtn');
const searchBtn = document.getElementById('searchBtn');
const closeBtn = document.getElementById('closeBtn');
const searchInput = document.getElementById('searchInput');


// OPEN OVERLAY
function openOverlay() {
    overlay.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeOverlay() {
    overlay.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
}

// TRIGGERS

hamburgerBtn.addEventListener('click', openOverlay);

searchBtn.addEventListener('click', function() {
    openOverlay();
    setTimeout(() => {
        searchInput.focus();
    }, 320);
});

closeBtn.addEventListener('click', closeOverlay);
backdrop.addEventListener('click', closeOverlay);

document.addEventListener('keydown', function(e) {
    if(e.key === 'Escape') closeOverlay();
});

