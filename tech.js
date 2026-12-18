const btnToggler = document.querySelector(".hamburger");
const btnTogglerClose = document.querySelector(".btn-close")
const sideNavbar = document.querySelector(".navbox");
btnToggler.addEventListener('click', () => {
    sideNavbar.classList.toggle('hidden');
});

