let show = true;
const menuContent = document.querySelector('.content');
const menutoggle = menuContent.querySelector('.menu-toggle');

menutoggle.addEventListener('click', () => {
    
    menuContent.classList.toggle('on', show);
    show = !show;

})