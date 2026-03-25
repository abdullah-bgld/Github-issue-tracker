document.getElementById("singUpBtn").addEventListener("click",()=>{
    const username = document.getElementById("username");
    const password = document.getElementById("password");

    console.log(username.value, password.value);

    if(username.value === "admin" && password.value === "admin123"){
        window.location.assign("home.html");
    }else{
        alert("Invalid Username or Password");
        return;
    }

    console.log("Login Button Clicked");
})
console.log("Login Page JS is working");