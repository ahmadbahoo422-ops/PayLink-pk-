document.getElementById("loginBtn").onclick = function () {
  alert("Login feature coming soon!");
};

document.getElementById("sendBtn").onclick = function () {
  alert("Send Money feature coming soon!");
};

document.getElementById("historyBtn").onclick = function () {
  alert("Transaction History coming soon!");
};const loginBtn = document.getElementById("loginBtn");
const phone = document.getElementById("phone");
const status = document.getElementById("status");

loginBtn.onclick = function () {

  if(phone.value.length !== 11){
    status.innerHTML = "Please enter a valid mobile number.";
    status.style.color = "red";
    return;
  }

  status.innerHTML = "OTP feature will be connected with Firebase later.";
  status.style.color = "green";

};