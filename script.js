document.addEventListener("DOMContentLoaded", function () {
  window.addEventListener("load", function () {
    const cssSelector = "input[type=text], input[type=email], input[type=password]";
    const fields = document.querySelectorAll(cssSelector);

    for (let f of fields) {
      f.addEventListener("focus", setBackground);
      f.addEventListener("blur", setBackground);
    }

    const tiles = document.querySelectorAll('.thumb');
    for (let f of fields) {
      f.addEventListener("focus", setBackground);
      f.addEventListener("blur", setBackground);
    }
  });
});

function setBackground(e) {
    if (e.type == "focus") {
      e.target.style.backgroundColor = "#fffae0";
    }

    else if (e.type == "blur") {
      e.target.style.backgroundColor = "white";
    }
  }

const form = document.querySelector("#signup-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById('username');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const termBox = document.getElementById('terms');

  let errorUser = document.getElementById("error-username");
  let errorEmail = document.getElementById("error-email");
  let errorPass = document.getElementById("error-password");
  let errorTerms = document.getElementById("error-terms");

  clearError(name, errorUser);
  clearError(email, errorEmail);
  clearError(password, errorPass);
  clearError(termBox, errorTerms);

  if (name.value == "") {
    errorMsg(name, errorUser, "Username is required");
    return;
  }

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email.value)) {
    errorMsg(email, errorEmail, "Enter a valid email.");
    return;
  }

  if (password.value.length < 8) {
    errorMsg(password, errorPass, "Please make sure length is more than 8.");
    return;
  }

  if (!termBox.checked) {
    errorMsg(termBox, errorTerms, "Please agree to the terms.");
    return;
  }

  const formExample = document.getElementById("signup-form");
  formExample.submit();
});

function errorMsg(field, error, message) {
  error.textContent = message;
  error.style.display = "block";
  field.classList.add("error-border");
}

function clearError(field, error) {
  error.textContent = "";
  error.style.display = "none";
  field.classList.remove("error-border");
}