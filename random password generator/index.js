const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertcontainerEl = document.querySelector(".alert-container");

btnEl.addEventListener("click", () => {
  createpassword();
});

copyIconEl.addEventListener("click", () => {
  copyPassword();
  if (inputEl.value) {
    alertcontainerEl.classList.remove("active");
    setTimeout(() => {
      alertcontainerEl.classList.add("active");
    }, 2000);
  }
});

function createpassword() {
  const chars =
    "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const passwordlen = 14;
  let password = "";
  for (let index = 0; index < passwordlen; index++) {
    const randomNo = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNo, randomNo + 1);
  }
  inputEl.value = password;
  alertcontainerEl.innerText = password + "copied";
}

function copyPassword() {
  inputEl.select();
  inputEl.setSelectionRange(0, 9999);
  navigator.clipboard.writeText(inputEl.value);
}
