const loginform = document.querySelector("#login-form");
const loginInput = document.querySelector("#login-form input");
const loginalert = document.querySelector("#login-alert");
const greeting = document.querySelector("#greeting");
const HIDDEN_CLASSNAME = "hidden";
const USERNAME_KEYS = "username";

const paintGreetings = () => {
  const username = loginInput.value;
  greeting.classList.remove(HIDDEN_CLASSNAME);
  greeting.innerText = `Hello, ${username}.`;
  loginform.classList.add(HIDDEN_CLASSNAME);
  localStorage.setItem(USERNAME_KEYS, username);
  document.querySelector("#todo-form").classList.remove(HIDDEN_CLASSNAME);
};

const greetingsession = () => {
  paintGreetings();
};

const onLoginListener = (e) => {
  e.preventDefault();
  if (loginInput.value === "") {
    loginalert.innerText = "Please write your username.";
  } else if (loginInput.value.length > 15) {
    loginalert.innerText =
      "Your username is so long. Write your username short.";
  } else {
    greetingsession();
  }
};

const savedUserName = localStorage.getItem(USERNAME_KEYS);

if (savedUserName === null) {
  loginform.classList.remove(HIDDEN_CLASSNAME);
  loginform.addEventListener("submit", onLoginListener);
} else {
  greeting.classList.remove(HIDDEN_CLASSNAME);
  greeting.innerText = `Hello, ${savedUserName}.`;
  document.querySelector("#todo-form").classList.remove(HIDDEN_CLASSNAME);
}

loginform.addEventListener("submit", onLoginListener);
