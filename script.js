const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const termsCheckbox = document.getElementById('terms');

const resetBtn = document.getElementById('resetBtn');
const togglePasswordBtn = document.getElementById('togglePassword');
const successMessage = document.getElementById('successMessage');

function setValid(input, errorId) {
  input.classList.remove('invalid');
  input.classList.add('valid');
  document.getElementById(errorId).textContent = '';
}

function setInvalid(input, errorId, message) {
  input.classList.remove('valid');
  input.classList.add('invalid');
  document.getElementById(errorId).textContent = message;
}

function validateName() {
  const value = nameInput.value.trim();
  if (value === '') {
    setInvalid(nameInput, 'nameError', "Ім'я є обов'язковим полем");
    return false;
  } else if (value.length < 2) {
    setInvalid(nameInput, 'nameError', "Ім'я повинно містити щонайменше 2 символи");
    return false;
  }
  setValid(nameInput, 'nameError');
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (value === '') {
    setInvalid(emailInput, 'emailError', "Email є обов'язковим полем");
    return false;
  } else if (!emailPattern.test(value)) {
    setInvalid(emailInput, 'emailError', 'Введіть коректну адресу електронної пошти');
    return false;
  }
  setValid(emailInput, 'emailError');
  return true;
}

function validatePassword() {
  const value = passwordInput.value;
  if (value === '') {
    setInvalid(passwordInput, 'passwordError', "Пароль є обов'язковим полем");
    return false;
  } else if (value.length < 6) {
    setInvalid(passwordInput, 'passwordError', 'Пароль повинен містити мінімум 6 символів');
    return false;
  }
  setValid(passwordInput, 'passwordError');
  return true;
}

function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  if (value === '') {
    setInvalid(confirmPasswordInput, 'confirmPasswordError', 'Підтвердіть введений пароль');
    return false;
  } else if (value !== passwordInput.value) {
    setInvalid(confirmPasswordInput, 'confirmPasswordError', 'Паролі не збігаються');
    return false;
  }
  setValid(confirmPasswordInput, 'confirmPasswordError');
  return true;
}

function validateTerms() {
  const termsError = document.getElementById('termsError');
  if (!termsCheckbox.checked) {
    termsError.textContent = 'Необхідно погодитися з умовами';
    return false;
  }
  termsError.textContent = '';
  return true;
}

nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', () => {
  validatePassword();
  if (confirmPasswordInput.value !== '') {
    validateConfirmPassword();
  }
});
confirmPasswordInput.addEventListener('input', validateConfirmPassword);
termsCheckbox.addEventListener('change', validateTerms);

nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
passwordInput.addEventListener('blur', validatePassword);
confirmPasswordInput.addEventListener('blur', validateConfirmPassword);

togglePasswordBtn.addEventListener('click', () => {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePasswordBtn.textContent = 'Сховати';
  } else {
    passwordInput.type = 'password';
    togglePasswordBtn.textContent = 'Показати';
  }
});

resetBtn.addEventListener('click', () => {
  form.reset();
  const inputs = [nameInput, emailInput, passwordInput, confirmPasswordInput];
  inputs.forEach(input => {
    input.classList.remove('valid', 'invalid');
  });

  const errorSpans = document.querySelectorAll('.error-message');
  errorSpans.forEach(span => {
    span.textContent = '';
  });

  passwordInput.type = 'password';
  togglePasswordBtn.textContent = 'Показати';
  successMessage.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isTermsValid = validateTerms();

  if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid && isTermsValid) {
    successMessage.textContent = 'Форму успішно заповнено!';
  } else {
    successMessage.textContent = '';
  }
});
