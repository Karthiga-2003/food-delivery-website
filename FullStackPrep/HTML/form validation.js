function validateLogin() {
  let user = document.getElementById("name").value.trim();
  let pass = document.getElementById("pword").value.trim();
  let mesg = document.getElementById("msg");

  if (user === "" || pass === "") {
    mesg.innerText = "❌ Both fields are required!";
    mesg.style.color = "red";
  } else {
    mesg.innerText = "✅ Login Successful!";
    mesg.style.color = "green";
  }
}
