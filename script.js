const message = document.querySelector('.message');

const email_register = document.querySelector('#email_register');
const email_login = document.querySelector('#email_login');

const fullname = document.querySelector('#fullname');
const password = document.querySelector('#password_register');
const password_login = document.querySelector('#password_login');

const btnRegister = document.querySelector('.btnRegister');
const btnLogin = document.querySelector('.btnLogin');

const validateEmail = email => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};
function openNewPage() {
  window.open('holidaygetaway.html', '_blank');
}

const loginSubmit = e => {
  e.preventDefault();
  if (!email_login.value && !password_login.value)
    message.textContent = 'Please enter email and password';
  else if (!email_login.value) message.textContent = 'Please enter email';
  else if (!validateEmail(email_login.value))
    message.textContent = 'Please enter valid email.';
  else if (!password_login.value) message.textContent = 'Please enter password';
  else if (password_login.value.length < 8)
    message.textContent = 'Password must be at least 8 characters';
  else {
    message.textContent = 'Successfully submitted!';
    openNewPage();

    email_login.value = '';
    password_login.value = '';
  }
};

try {
  btnLogin.addEventListener('click', loginSubmit);
} catch (err) {
  console.error(err.message);
}

const registerSubmit = e => {
  e.preventDefault();
  if (!fullname.value && !email_register.value && !password.value)
    message.textContent = ' Please enter full name, email and password';
  else if (!fullname.value) message.textContent = 'Please enter full name';
  else if (!email_register.value) message.textContent = 'Please enter email';
  else if (!validateEmail(email_register.value))
    message.textContent = 'Please enter valid email.';
  else if (!password.value) message.textContent = 'Please enter password';
  else if (password.value.length < 8)
    message.textContent = 'Password must be at least 8 characters';
  else {
    message.textContent = 'Successfully submitted!';
    email_register.value = '';
    password.value = '';
    fullname.value = '';
  }
};

try {
  btnRegister.addEventListener('click', registerSubmit);
} catch (err) {
  console.error(err.message);
}
