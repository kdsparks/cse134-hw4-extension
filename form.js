const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const commentsInput = document.querySelector('#comments');
const nameError = document.querySelector('#name_error');
const emailError = document.querySelector('#email_error');
const commentsError = document.querySelector('#comments_error');

function validateName() {
    const validityState = nameInput.validity;

    // Clear any previous tips for invalid input
    nameInput.setCustomValidity('');

    if (validityState.valueMissing || validityState.tooShort) {
        nameInput.setCustomValidity("Please enter your name.");
    }

    if (nameInput.validity.valid) {
        nameError.textContent = '';
    }
    else {
        nameError.textContent = `Name: ${nameInput.validationMessage}`;
    }

    return nameInput.validity.valid;
}

nameInput.addEventListener('change', () => validateName());

nameInput.addEventListener('input', () => {
    nameInput.setCustomValidity('');
});

function validateEmail() {
    const validityState = emailInput.validity;

    // Clear any previous tips for invalid input
    emailInput.setCustomValidity('');

    if (validityState.valueMissing) {
        emailInput.setCustomValidity("Please enter your email address.");
    }

    if (emailInput.validity.valid) {
        emailError.textContent = '';
    }
    else {
        emailError.textContent = `Email: ${emailInput.validationMessage}`;
    }

    return emailInput.validity.valid
}

emailInput.addEventListener('change', () => validateEmail());

emailInput.addEventListener('input', () => {
    emailInput.setCustomValidity('');
});

function validateComments() {
    const validityState = commentsInput.validity;

    // Clear any previous tips for invalid input
    commentsInput.setCustomValidity('');

    if (validityState.valueMissing) {
        commentsInput.setCustomValidity("Please enter a message to send to me.");
    }

    if (commentsInput.validity.valid) {
        commentsError.textContent = '';
    }
    else {
        commentsError.textContent = `Comments: ${commentsInput.validationMessage}`;
    }

    return commentsInput.validity.valid
}

commentsInput.addEventListener('change', () => validateComments());

commentsInput.addEventListener('input', () => {
    commentsInput.setCustomValidity('');
});