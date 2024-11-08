// Fonction pour basculer l'affichage du menu
function toggleMenu() {
    const menu = document.getElementById('menu');
    menu.classList.toggle('active');
}

// Ce script permet d'activer et de désactiver le menu burger
document.addEventListener('DOMContentLoaded', function() {
    // Lorsqu'on passe la souris sur un élément de la liste, on affiche son sous-menu
    const menuItems = document.querySelectorAll('.menu li');

    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const subMenu = item.querySelector('ul');
            if (subMenu) {
                subMenu.style.display = 'block';
            }
        });

        item.addEventListener('mouseleave', function() {
            const subMenu = item.querySelector('ul');
            if (subMenu) {
                subMenu.style.display = 'none';
            }
        });
    });
});
