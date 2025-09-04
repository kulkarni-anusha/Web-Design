(function() {
    'use strict';
    
    const form = document.getElementById('registration-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const confirmEmailInput = document.getElementById('confirm-email');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const confirmEmailError = document.getElementById('confirm-email-error');
    
    function showError(input, errorElement, message) {
        errorElement.innerText = message;
        input.classList.add('error');
    }
    
    function clearError(input, errorElement) {
        errorElement.innerText = '';
        input.classList.remove('error');
    }
    
    function validateName() {
        if (nameInput.value.trim() === '') {
            showError(nameInput, nameError, 'Name is required');
            return false;
        }
        clearError(nameInput, nameError);
        return true;
    }
    
    function validateEmail() {
        if (emailInput.value.trim() === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        }
        clearError(emailInput, emailError);
        return true;
    }
    
    function validateConfirmEmail() {
        if (confirmEmailInput.value !== emailInput.value) {
            showError(confirmEmailInput, confirmEmailError, 'Emails do not match');
            return false;
        }
        clearError(confirmEmailInput, confirmEmailError);
        return true;
    }

  
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    
    
    confirmEmailInput.addEventListener('input', function() {
        clearError(confirmEmailInput, confirmEmailError);
    });
    
    form.addEventListener('submit', function(e) {
        let isValid = true;
        
        if (!validateName()) isValid = false;
        if (!validateEmail()) isValid = false;

        
        if (!validateConfirmEmail()) isValid = false;

        if (!isValid) {
            e.preventDefault();
        }
    });
})();(function() {
    'use strict';
    
    const form = document.getElementById('registration-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const confirmEmailInput = document.getElementById('confirm-email');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const confirmEmailError = document.getElementById('confirm-email-error');
    
    function showError(input, errorElement, message) {
        errorElement.innerText = message;
        input.classList.add('error');
    }
    
    function clearError(input, errorElement) {
        errorElement.innerText = '';
        input.classList.remove('error');
    }
    
    function validateName() {
        if (nameInput.value.trim() === '') {
            showError(nameInput, nameError, 'Name is required');
            return false;
        }
        clearError(nameInput, nameError);
        return true;
    }
    
    function validateEmail() {
        if (emailInput.value.trim() === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        }
        clearError(emailInput, emailError);
        return true;
    }
    
    function validateConfirmEmail() {
        if (confirmEmailInput.value.trim() === '') {
            showError(confirmEmailInput, confirmEmailError, 'Confirm Email is required');
            return false;
        }
        if (confirmEmailInput.value !== emailInput.value) {
            showError(confirmEmailInput, confirmEmailError, 'Emails do not match');
            return false;
        }
        clearError(confirmEmailInput, confirmEmailError);
        return true;
    }

    
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
  
    confirmEmailInput.addEventListener('input', function() {
        clearError(confirmEmailInput, confirmEmailError);
    });
    
    form.addEventListener('submit', function(e) {
        let isValid = true;
        
        if (!validateName()) isValid = false;
        if (!validateEmail()) isValid = false;
        if (!validateConfirmEmail()) isValid = false;
        if (!isValid) {
            e.preventDefault();
        }
    });
})();