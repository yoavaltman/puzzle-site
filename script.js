function checkPassword() {
  const input = document.getElementById("password").value.trim().toLowerCase();
  const correctPassword = "interview"; // you can change this
  const errorMsg = document.getElementById("error-message");

  if (input === correctPassword) {
    window.location.href = "secret.html";
  } else {
    errorMsg.textContent = "Incorrect password. Try again!";
  }
}
