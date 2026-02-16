const usernameSpan=document.querySelector("#username");
const loginTimeSpan=document.querySelector("#login-time");

window.onload=function(){
    const username=this.localStorage.getItem("username");
    usernameSpan.innerText=username;
    loginTimeSpan.innerText=new Date().toLocaleTimeString();
    loginTimeSpan.style.color="#FF0000";
}