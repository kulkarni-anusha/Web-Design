"use strict";
document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("menu-btn");
    const menuDropdown = document.getElementById("menu-dropdown");


    menuButton.addEventListener("click", function (event) {
        event.stopPropagation();
        menuDropdown.classList.toggle("show");
    });


    document.addEventListener("click", function (event) {
        if (!menuButton.contains(event.target) && !menuDropdown.contains(event.target)) {
            menuDropdown.classList.remove("show");
        }
    });


    const modalEl = document.querySelector('.modal');
    const openEls = document.querySelectorAll('.card-link');
    const cancelBtn = document.querySelector('.cancel-btn');
    const form = document.getElementById('form');

    function closeModal() {
        modalEl.style.display = 'none';

        form.reset();
        clearValidationErrors();
    }

    function clearValidationErrors() {
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => {
            input.classList.remove('error');
            const errorEl = document.getElementById(`${input.id}-error`);
            const errorEl2 = document.getElementById(`${input.id}-error2`);
            if (errorEl) errorEl.style.visibility = 'hidden';
            if (errorEl2) errorEl2.style.visibility = 'hidden';
        });
    }

    openEls.forEach((openEl) => {
        openEl.addEventListener('click', () => {
            modalEl.style.display = 'block';
            modalEl.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
        });
    });

    cancelBtn.addEventListener('click', closeModal);


    modalEl.addEventListener('click', (event) => {
        if (event.target === modalEl) {
            closeModal();
        }
    });


    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && modalEl.style.display === 'block') {
            closeModal();
        }
    });


    const emailEl = document.querySelector('.email');
    const email2El = document.querySelector('.email2');

    function validateEmail(email) {
        return email.includes('@');
    }

    function validateField(input, confirmInput = null) {
        const value = input.value.trim();
        let isValid = true;


        input.classList.remove('error');
        document.getElementById(`${input.id}-error`).style.visibility = 'hidden';
        if (input.id === 'email') {
            document.getElementById('email-error2').style.visibility = 'hidden';
        }


        if (!value) {
            isValid = false;
            input.classList.add('error');
            document.getElementById(`${input.id}-error`).style.visibility = 'visible';
        }


        if (input.id === 'email' && value) {
            if (!validateEmail(value)) {
                isValid = false;
                input.classList.add('error');
                document.getElementById('email-error2').style.visibility = 'visible';
            }
        }


        if (input.id === 'email2' && confirmInput && value) {
            if (value !== confirmInput.value.trim()) {
                isValid = false;
                input.classList.add('error');
                document.getElementById('email2-error').style.visibility = 'visible';
            }
        }

        return isValid;
    }


    emailEl.addEventListener('input', () => {
        validateField(emailEl);
        if (email2El.value) {
            validateField(email2El, emailEl);
        }
    });

    email2El.addEventListener('input', () => {
        validateField(email2El, emailEl);
    });


    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const isEmailValid = validateField(emailEl);
        const isEmail2Valid = validateField(email2El, emailEl);

        if (isEmailValid && isEmail2Valid) {
            form.submit();
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const accordionBtns = document.querySelectorAll('.accordion-btn');

    accordionBtns.forEach(button => {
        button.addEventListener('click', function () {
            this.classList.toggle('active');
            const content = this.nextElementSibling;

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const carousel = document.querySelector('.carousel-container');
    let angle = 0;

    function rotateCarousel(direction) {
        angle += direction === 'next' ? -90 : 90;
        carousel.style.transform = `rotateY(${angle}deg)`;
    }

    document.querySelector('.carousel-btn-next').addEventListener('click', function () {
        rotateCarousel('next');
    });

    document.querySelector('.carousel-btn-prev').addEventListener('click', function () {
        rotateCarousel('prev');
    });

    setInterval(() => rotateCarousel('next'), 5000);
});