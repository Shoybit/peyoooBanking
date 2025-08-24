const validpin = 1234;
const transactionsData =[]


// functions to get input values

function geyInputNumber(id){
    const inputField=document.getElementById(id)
    const inputFieldValue =inputField.value;
    const inputFieldValueNumber = parseInt(inputFieldValue)

    return inputFieldValueNumber;
}

function getInputValue (id){
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    return inputFieldValue
}
// function to get Innertext
function getInnertext(id){
    const element = document.getElementById(id)
    const elementValue = element.innerText
    const elementValueNumber =parseInt(elementValue)
    return elementValueNumber
}

// function to set innerText
function setInnerText(value){
    const availableBalanceElement =document.getElementById("available-balance")
    availableBalanceElement.innerText=value
}

// function handel toggole

function handelToggole(id) {
        const forms = document.getElementsByClassName("form")
        for(const form of forms){
        form.style.display = "none"
    }

    document.getElementById(id).style.display ="block"
    
}

// function to handel buttons
function handelButtonToggle(id){
         const formbtns = document.getElementsByClassName('form-btn')   
     
     for(const btn of formbtns){
        btn.classList.remove("border-[#0874f2]","bg-[#0874f20d]")

        btn.classList.add("border-gray-300")
     }

     document.getElementById(id).classList.remove("border-gray-300")
     document.getElementById(id).classList.add("border-[#0874f2]","bg-[#0874f20d]")




}



// add money
document.getElementById('add-money-btn').addEventListener('click',function(e){
e.preventDefault()

const bank = getInputValue ("bank")
const accountNumber = document.getElementById('account-number').value


const amount = geyInputNumber("add-amount")


const pin =  geyInputNumber("add-pin")


const availableBalance = getInnertext('available-balance')


if(accountNumber.length < 11){
    alert("plase provide valid account number")
    return;
}
if(pin !== validpin){
    alert("plase provide valid pin number")
    return;
}


const totaNewAvailableBalance= amount+availableBalance

setInnerText(totaNewAvailableBalance)

const data = {
    name:"Add Money",
    date:new Date()  
}
    transactionsData.push(data)

})

// cash out
document.getElementById("withdraw-btn").addEventListener("click",function(e){
e.preventDefault();

const accountNumber = document.getElementById('account').value

const ammount = geyInputNumber("withdraw-ammount")

const availableBalance = getInnertext("available-balance")

if(account.length < 11){
    alert("plase provide valid account number")
    return;
}
if(pin !== validpin){
    alert("plase provide valid pin number")
    return;
}

const totaNewAvailableBalance = availableBalance - ammount
console.log(totaNewAvailableBalance);

setInnerText(totaNewAvailableBalance)

    const data = {
    name:"Cash Out",
    date:new Date()   
}
    transactionsData.push(data)

})

// transfression
document.getElementById("transfer-money").addEventListener("click",function(e){
e.preventDefault();

const ammount = geyInputNumber("transfer-ammount")



const availableBalance =getInnertext("available-balance")

const totaNewAvailableBalance = availableBalance - ammount
console.log(totaNewAvailableBalance);

setInnerText(totaNewAvailableBalance)
    const data = {
    name:"Transfer Money",
    date:new Date()  
}
    transactionsData.push(data)

})

document.getElementById("transactions-button").addEventListener("click",function(){
    const transactionsContainer = document.getElementById("transaction-container")

    for(const data of transactionsData){
        const div = document.createElement("div")
        div.innerHTML= `
                    <div class="bg-white rounded-s-xl p-3 flex justify-between items-center">
        <div class="flex items-center ">
         <div class=" p-3 rounded-full bg-[#f4f5f7]">
           <img src="./assets/wallet1.png" class=" mx-auto" alt="">  
         </div>
         <div class="ml-4">
          <h1>${data.name}</h1>
          <p>${data.date}</p>
         </div>
        </div>
        <i class="fa-solid fa-ellipsis-vertical"></i>
       </div>
        `
        transactionsContainer.appendChild(div)
        console.log(data);
    }
})

// toggling futures

document.getElementById("add-button").addEventListener('click',function(e){
     handelToggole("add-money-parent")

    handelButtonToggle("add-button")

})

document.getElementById("cash-out-button").addEventListener('click',function(){

    handelToggole("cash-out-parents")

    handelButtonToggle("cash-out-button")
})




document.getElementById("transfer-button").addEventListener('click',function(){

     handelToggole("transfer-parents")

    handelButtonToggle("transfer-button")


})

document.getElementById("get-bonus-button").addEventListener('click',function(){

      handelToggole("get-bonus-parents")

    handelButtonToggle("get-bonus-button")

})
document.getElementById("bill-btn").addEventListener('click',function(){

      handelToggole("pay-bill-parents")

    handelButtonToggle("bill-btn")

})



document.getElementById("transactions-button").addEventListener('click',function(){

      handelToggole("transactions-parent")

    handelButtonToggle("transactions-button")

})