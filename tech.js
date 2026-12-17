const btnToggler = document.querySelector(".hamburger");
const btnTogglerClose = document.querySelector(".btn-close")
const sideNavbar = document.querySelector(".navbox");
btnToggler.addEventListener('click', () => {
    sideNavbar.classList.toggle('max-[1027px]:translate-x-full');
});

btnTogglerClose.addEventListener("click", () =>{
    sideNavbar.classList.toggle('max-[1027px]:translate-x-full');
})