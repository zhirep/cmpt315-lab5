document.addEventListener("DOMContentLoaded", function () {
  window.addEventListener("load", function () {
    const cssSelector = "input[type=text], input[type=email], input[type=password]";
    const fields = document.querySelectorAll(cssSelector);

    for (let f of fields) {
      f.addEventListener("focus", setBackground);
      f.addEventListener("blur", setBackground);
    }
  });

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

    if (name.value.trim() == "") {
      errorMsg(name, errorUser, "Username is required");
      return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email.value.trim())) {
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

    alert(`Thank you for registering, ${name.value}!`);
    const formExample = document.getElementById("signup-form");
    formExample.submit();
  });

  const thumbs = document.querySelectorAll(".thumb");
  const caption = document.getElementById("image-caption");

  for (let t of thumbs) {
    t.addEventListener("click", function () {
      expandThumb(t, thumbs, caption);
    });

    t.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        expandThumb(t, thumbs, caption);
      }
    });
  }
});

function setBackground(e) {
  if (e.type == "focus") {
    e.target.style.backgroundColor = "#fffae0";
  }

  else if (e.type == "blur") {
    e.target.style.backgroundColor = "white";
  }
}

function errorMsg(element, error, message) {
  error.textContent = message;
  error.style.display = "block";
  element.classList.add("error-border");
}

function clearError(field, error) {
  error.textContent = "";
  error.style.display = "none";
  field.classList.remove("error-border");
}

function expandThumb(thumb, thumbs, caption) {
  for (let t of thumbs) {
    t.classList.remove("expanded");
  }

  thumb.classList.add("expanded");

  const cityName = thumb.dataset.city;
  caption.textContent = `You selected: ${cityName}`;
}