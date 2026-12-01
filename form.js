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

    return nameInput.checkValidity();
}

nameInput.addEventListener('change', () => validateName());

nameInput.addEventListener('input', () => {
    nameInput.setCustomValidity('');
});