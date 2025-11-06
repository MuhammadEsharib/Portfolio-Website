//  JavaScript for Hamburger menu 
const navtoggle = document.getElementById('nav-toggle');
const navlinks = document.getElementById('nav-links');
navtoggle.addEventListener('click', () => { navlinks.classList.toggle('show') });
