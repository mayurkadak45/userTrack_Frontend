const loginButton = document.querySelector(".login-btn");
const registerButton = document.querySelector(".register-btn");

loginButton.addEventListener("click", () => {
    window.location.href = "login.html";
});


registerButton.addEventListener("click",()=>{
    window.location.href = "register.html";
})
