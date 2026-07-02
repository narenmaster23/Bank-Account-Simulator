let balance = Number(localStorage.getItem("balance")) || 10000
let totalDeposit = Number(localStorage.getItem("deposit")) || 0
let totalWithdraw = Number(localStorage.getItem("withdraw")) || 0

let history = JSON.parse(localStorage.getItem("history")) || []

const balanceText = document.getElementById("balance")
const depositText = document.getElementById("depositTotal")
const withdrawText = document.getElementById("withdrawTotal")
const historyList = document.getElementById("historyList")
const message = document.getElementById("message")
const amountInput = document.getElementById("amount")

function formatMoney(value){
    return "₹" + value.toLocaleString("en-IN")
}

function saveData(){

    localStorage.setItem("balance",balance)
    localStorage.setItem("deposit",totalDeposit)
    localStorage.setItem("withdraw",totalWithdraw)
    localStorage.setItem("history",JSON.stringify(history))

}

function updateScreen(){

    balanceText.innerText = formatMoney(balance)

    depositText.innerText = formatMoney(totalDeposit)

    withdrawText.innerText = formatMoney(totalWithdraw)

    historyList.innerHTML = ""

    history.slice().reverse().forEach(item=>{

        let li=document.createElement("li")

        li.innerHTML=item

        historyList.appendChild(li)

    })

}

function showMessage(text,color){

    message.innerText=text

    message.style.color=color

}

function deposit(){

    let amount=Number(amountInput.value)

    if(amount<=0 || isNaN(amount)){

        showMessage("Enter a valid amount.","#ffe066")

        return

    }

    balance+=amount

    totalDeposit+=amount

    history.push("🟢 Deposited "+formatMoney(amount))

    saveData()

    updateScreen()

    showMessage("Deposit Successful","#7CFC00")

    amountInput.value=""

}

function withdrawMoney(){

    let amount=Number(amountInput.value)

    if(amount<=0 || isNaN(amount)){

        showMessage("Enter a valid amount.","#ffe066")

        return

    }

    if(amount>balance){

        showMessage("Insufficient Balance","#ff6b6b")

        return

    }

    balance-=amount

    totalWithdraw+=amount

    history.push("🔴 Withdrawn "+formatMoney(amount))

    saveData()

    updateScreen()

    showMessage("Withdrawal Successful","#7CFC00")

    amountInput.value=""

}

function checkBalance(){

    showMessage("Available Balance : "+formatMoney(balance),"white")

}

function clearHistory(){

    history=[]

    saveData()

    updateScreen()

    showMessage("History Cleared","#ffffff")

}

document.getElementById("themeBtn").onclick=function(){

    document.body.classList.toggle("dark")

}

updateScreen()