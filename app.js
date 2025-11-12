const myForm = document.querySelector("#myForm");
const username = document.querySelector("#username");
const submitBtn = document.querySelector("#submitBtn");
const wrongUsername = document.querySelector("#wrongUsername");
const password = document.querySelector("#password");
const wrongPassword = document.querySelector("#wrongPassword");
const confirmPassword = document.querySelector("#confirmPassword");
const wrongConfirmPassword = document.querySelector("#wrongConfirmPassword");
const showHideBtn1 = document.querySelector("#show1");
const showHideBtn2 = document.querySelector("#show2");
const phoneNumber = document.querySelector("#phoneNumber");
const wrongNumber = document.querySelector("#wrongNumber");
const age = document.querySelector("#age");
const wrongAge = document.querySelector("#wrongAge");

let usernameValid = false;
let passwordValid = false;
let confirmPassValid = false;
let phoneValid = true; // optional
let ageValid = false;

//Username:
function usernameBox() {
  let userLength = username.value.length;
  console.log(userLength);

  if (userLength > 2 && userLength < 14) {
    console.log("perfect");
    wrongUsername.innerHTML = "✅Valid username";
    // wrongUsername.innerHTML = "";
    wrongUsername.style.color = "green";
    usernameValid = true;
  } else {
    wrongUsername.innerHTML = `You must use 3 to 15 characters <br> (Only letters, numbers, and underscores allowed)`;
    wrongUsername.style.color = "red";
    usernameValid = false;
  }
  submitEnable()
}

//Password
function passwordBox() {
  const passValue = password.value;
  if (passValue.length === "") {
    wrongPassword.innerHTML = "Password can't be empty!";
    wrongPassword.style.color = "red";
    passwordValid = false;
  } else if (passValue.length >= 8) {
    wrongPassword.innerHTML = "Valid password";
    wrongPassword.style.color = "green";
    passwordValid = true;
  } else {
    wrongPassword.innerHTML = "Please enter atleast 8 characters!";
    wrongPassword.style.color = "red";
    passwordValid = false;
  }
  submitEnable()
}

//Confirm Password:
function confirmPasswordBox() {
  const confirmPassValue = confirmPassword.value;
  if (password.value.length != "") {
    if (confirmPassValue.length === 0) {
      wrongConfirmPassword.innerHTML = "Please confirm  your password!";
      wrongConfirmPassword.style.color = "red";
      confirmPassValid = false;
    } else if (confirmPassValue === password.value) {
      wrongConfirmPassword.innerHTML = "Password matched";
      wrongConfirmPassword.style.color = "green";
      confirmPassValid = true;
    } else {
      wrongConfirmPassword.innerHTML = "Don't match!";
      wrongConfirmPassword.style.color = "red";
      confirmPassValid = false;
    }
  } else {
    wrongPassword.innerHTML = "Enter your password";
    wrongPassword.style.color = "red";
    confirmPassword.value = "";
    confirmPassValid = false;
  }
  submitEnable()
}

//Show - Hide Icon:
function showHideBox1() {
  console.log("changed");
  const currentStatus = password.type;
  if (password.value.length != "") {
    if (currentStatus == "text") {
      password.type = "password";
      showHideBtn1.style.color = "";
    } else {
      password.type = "text";
      showHideBtn1.style.color = "white";
    }
  } else {
    return;
  }
}

function showHideBox2() {
  console.log("changed");
  const currentStatus = confirmPassword.type;
  if (password.value.length != "") {
    if (currentStatus == "text") {
      confirmPassword.type = "password";
      showHideBtn2.style.color = "";
    } else {
      confirmPassword.type = "text";
      showHideBtn2.style.color = "white";
    }
  } else {
    return;
  }
}

showHideBtn1.addEventListener("click", showHideBox1);
showHideBtn2.addEventListener("click", showHideBox2);

//Phone Number:
function phoneNumberBox() {
  const phoneNumberValue = phoneNumber.value;
  if (phoneNumberValue.length === 11) {
    wrongNumber.innerHTML = "✅";
    wrongNumber.style.color = "green";

  } else {
    wrongNumber.innerHTML = "Enter valid phone number!";
    wrongNumber.style.color = "red";

  }

}

//Age:
function ageBox() {
  const ageValue = age.value;
  if (ageValue >= 18 && ageValue <= 100) {
    wrongAge.innerHTML = `✅`;
    wrongAge.style.color = "green";
    ageValid = true
  } else {
    wrongAge.innerHTML = "You must be 18+";
    wrongAge.style.color = "red";
    ageValid = false
  }
  submitEnable()
}

username.addEventListener("input", usernameBox);
password.addEventListener("input", passwordBox);
confirmPassword.addEventListener("input", confirmPasswordBox);
phoneNumber.addEventListener("input", phoneNumberBox);
age.addEventListener("input", ageBox);

myForm.addEventListener("submit", (event) => {
  event.preventDefault();
  usernameBox();
  passwordBox();
  confirmPasswordBox();
  phoneNumberBox();
  ageBox();
});

function submitEnable() {
  if (
    usernameValid &&
    passwordValid &&
    confirmPassValid &&
    phoneValid &&
    ageValid
  ) {
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = true;
  }
}
