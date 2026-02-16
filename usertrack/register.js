const form=document.querySelector("#registeration-form");


form.addEventListener("submit",async (event)=>{

    const username=form.username.value;
    const password=form.password.value;
    

    event.preventDefault();

    const response=await fetch("http://127.0.0.1:3000/register/submit",{
        method:"post",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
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
        alert(data.message);
        window.location.href="login.html";
    }

})