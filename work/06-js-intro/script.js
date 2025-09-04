"use strict";

(function () {
    const menuButton = document.querySelector('.menu-button');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    const menuItems = dropdownMenu.querySelectorAll('[role="menuitem"]');

    const toggleDropdown = () => {
        const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', !isExpanded);
        dropdownMenu.classList.toggle('open');

        if (!isExpanded) {
            menuItems.forEach(item => {
                item.setAttribute('tabindex', '0');
            });
        } else {
            menuItems.forEach(item => {
                item.setAttribute('tabindex', '-1');
            });
            menuButton.focus();
        }
    };

    menuButton.addEventListener('click', toggleDropdown);

    document.addEventListener('click', (event) => {
        if (!menuButton.contains(event.target) && !dropdownMenu.contains(event.target)) {
            closeDropdown();
        }
    });

    const closeDropdown = () => {
        dropdownMenu.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuItems.forEach(item => {
            item.setAttribute('tabindex', '-1');
        });
        menuButton.focus();
    };

    document.addEventListener('keydown', (event) => {
        if (!dropdownMenu.classList.contains('open') &&
            !menuButton.contains(event.target)) {
            return;
        }

        const currentElement = document.activeElement;

        switch (event.key) {
            case 'Escape':
                event.preventDefault();
                closeDropdown();
                break;

            case 'Enter':
                if (currentElement.getAttribute('role') === 'menuitem') {
                    return true;
                }

                if (currentElement === menuButton) {
                    event.preventDefault();
                    toggleDropdown();
                }
                break;

            case 'Tab':
                if (dropdownMenu.classList.contains('open')) {
                    if (currentElement === menuItems[menuItems.length - 1] && !event.shiftKey) {
                        closeDropdown();
                    }

                    if (currentElement === menuItems[0] && event.shiftKey) {
                        closeDropdown();
                    }
                }
                break;
        }
    });
})();