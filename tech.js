const btnToggler = document.querySelector(".hamburger");
const navbar = document.querySelector(".navbar-cont");
console.log(navbar);

const sideNavbar = document.querySelector(".navbox");

btnToggler.addEventListener('click', () => {
    sideNavbar.classList.toggle('hidden');
});


    
    
