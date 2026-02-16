const form=document.querySelector("#login-form");


form.addEventListener("submit",async (event)=>{
    event.preventDefault();

    const username=form.username.value;
    const password=form.password.value;

    

    const response=await fetch("http://127.0.0.1:3000/login/submit",{
        method:"post",
        headers:{
            "Content-Type": "application/json"
        },
        body:JSON.stringify({
            username:username,
            password:password
        })
    })

    const data=await response.json();


    if(!response.ok){
        alert(data.message);
        form.reset();
    }
    else{
        localStorage.setItem("username",data.username);
        // document.cookie=`username=${data.username}`;
        window.location.href="profile.html";
    }

})