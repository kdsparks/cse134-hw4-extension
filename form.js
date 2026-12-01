const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const commentsInput = document.querySelector('#comments');
const nameError = document.querySelector('#name_error');
const emailError = document.querySelector('#email_error');
const commentsError = document.querySelector('#comments_error');
const commentsMaxLength = commentsInput.maxLength;
const warningThreshold = 100;
const charCount = document.querySelector('#char_count');

/* Name Validation */
function validateName() {
    // Clear any previous tips for invalid input
    nameInput.setCustomValidity('');

    const validityState = nameInput.validity;

    if (validityState.valueMissing) {
        nameInput.setCustomValidity("Please enter your name.");
    }
    else if (validityState.tooShort) {
        nameInput.setCustomValidity("Please enter your name at least 1 character long.");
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

/* Email Validation */
function validateEmail() {
     // Clear any previous tips for invalid input
    emailInput.setCustomValidity('');

    const validityState = emailInput.validity;

    if (validityState.valueMissing) {
        emailInput.setCustomValidity("Please enter your email address.");
    }
    else if (validityState.typeMismatch) {
        emailInput.setCustomValidity('Please enter a valid email address (example: me@example.com).');
    }

    if (emailInput.validity.valid) {
        emailError.textContent = '';
    }
    else {
        emailError.textContent = `Email: ${emailInput.validationMessage}`;
    }

    return emailInput.validity.valid;
}

emailInput.addEventListener('change', () => validateEmail());

emailInput.addEventListener('input', () => {
    emailInput.setCustomValidity('');
});

/* Comments Validation */
function validateComments() {
    // Clear any previous tips for invalid input
    commentsInput.setCustomValidity('');

    const validityState = commentsInput.validity;

    if (validityState.valueMissing) {
        commentsInput.setCustomValidity("Please enter a message to send to me.");
    }
    else if (validityState.tooShort) {
        commentsInput.setCustomValidity('Please enter a message at least 10 characters long.');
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
    updateCharacterCount();
});

updateCharacterCount();

/* Comments Character Counting */
function updateCharacterCount() {
    const remaining = commentsMaxLength - commentsInput.value.length;

    if (remaining === 0) {
        charCount.textContent = 'You have reached the character limit for a message.';
        charCount.classList.add('limit_reached');
        charCount.classList.remove('near_limit');
    }
    else if (remaining <= warningThreshold) {
        charCount.textContent = `${remaining} characters remaining. You are approaching the character limit for a message.`;
        charCount.classList.add('near_limit');
        charCount.classList.remove('limit_reached');
    }
    else {
        charCount.textContent = `${remaining} characters remaining.`;
        charCount.classList.remove('near_limit', 'limit_reached');
    }
}