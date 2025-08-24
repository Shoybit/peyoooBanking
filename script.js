// login-button functionality

document.getElementById('login-button').addEventListener('click',function(e){
    e.preventDefault();
    const mobileNumber = 12345678910;
    const pinNumber = 1234;
    const mobileNumberValue = document.getElementById('mobile-number').value;
    const mobileNumberValueConvarted = parseInt(mobileNumberValue)
    const pinNumberValue =document.getElementById('pin-number').value;
    const pinNumberValueConvarted = parseInt(pinNumberValue)

    
    if(mobileNumberValueConvarted === mobileNumber && pinNumberValueConvarted === pinNumber){
        window.location.href="./home.html   "
    }else{
        alert("Invalid Cradencial");
    }
})