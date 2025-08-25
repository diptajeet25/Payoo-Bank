let trans=[];
let transobj={
    name:"Add",
    date:"today"
    
};
function getValue(id) {
    let x = document.getElementById(id).value;
    x = parseInt(x);
    return x;
}
function toggle(id)
{
    document.getElementById("addmoney").classList.add("hidden");
    document.getElementById("cashout").classList.add("hidden");
document.getElementById("paymoney").classList.add("hidden");
document.getElementById("transfer").classList.add("hidden");
document.getElementById("getbonus").classList.add("hidden");
document.getElementById("transition").classList.add("hidden");
document.getElementById(id).classList.remove("hidden");

}
function togglecolor(id)
{
    document.getElementById("addmoneycard").classList.add("bg-white", "border-gray-500", "text-black");
    document.getElementById("cashoutcard").classList.add("bg-white", "border-gray-500", "text-black");
document.getElementById("paymoneycard").classList.add("bg-white", "border-gray-500", "text-black");
document.getElementById("transfercard").classList.add("bg-white", "border-gray-500", "text-black");
document.getElementById("getbonuscard").classList.add("bg-white", "border-gray-500", "text-black");
document.getElementById("transitioncard").classList.add("bg-white", "border-gray-500", "text-black");
 document.getElementById("addmoneycard").style.backgroundColor = "#FFFFFF";
    document.getElementById("cashoutcard").style.backgroundColor = "#FFFFFF";
document.getElementById("paymoneycard").style.backgroundColor = "#FFFFFF";
document.getElementById("transfercard").style.backgroundColor = "#FFFFFF";
document.getElementById("getbonuscard").style.backgroundColor = "#FFFFFF";
document.getElementById("transitioncard").style.backgroundColor = "#FFFFFF";
 document.getElementById("addmoneycard").style.color = "black";
    document.getElementById("cashoutcard").style.color = "black";
document.getElementById("paymoneycard").style.color = "black";
document.getElementById("transfercard").style.color = "black";
document.getElementById("getbonuscard").style.color = "black";
document.getElementById("transitioncard").style.color = "black";
document.getElementById(id).classList.remove("border-gray-500");
document.getElementById(id).classList.add( "border-blue-600", "text-blue-600");
document.getElementById(id).style.backgroundColor = "#DBEAFE"
document.getElementById(id).style.color = "blue"


}


let addmoney=document.getElementById("addmoneycard");
addmoney.addEventListener('click',function() {
     togglecolor("addmoneycard");
 toggle("addmoney");
let btnadd=document.getElementById("btnadd");

btnadd.addEventListener('click',function() {
    let amounttoadd= getValue("amounttoadd");
    let availableamount=parseInt(document.getElementById("availableamount").innerText);
    let acnum = document.getElementById("acnum").value;
    let addpin = document.getElementById("addpin").value;
let newTrans = {
    name: "Add Money",
    date: new Date().toLocaleTimeString()
};
trans.unshift(newTrans);

    if (acnum.length !== 11 || addpin.length !== 4) {
        alert("Invalid Credentials");
        return;
    }

    if (isNaN(amounttoadd) || amounttoadd <= 0) {
        alert("Please enter a valid amount");
        return;
    }
    let newAmount = amounttoadd + availableamount;
    document.getElementById("availableamount").innerText = newAmount;
    alert("Add Money Successful");
});
});




let cashout=document.getElementById("cashoutcard");
cashout.addEventListener('click',function() {
     togglecolor("cashoutcard");
  toggle("cashout");

let btnwithdraw=document.getElementById("btnwithdraw");

btnwithdraw.addEventListener('click',function() {
    let amounttoout= getValue("amounttoout");
    let availableamount=parseInt(document.getElementById("availableamount").innerText);
    let agnum = document.getElementById("agnum").value;
    let outpin = document.getElementById("outpin").value;
let newTrans = {
    name: "Cash Out",
    date: new Date().toLocaleTimeString()
};
trans.unshift(newTrans);

    if (agnum.length !== 11 || outpin.length !== 4) {
        alert("Invalid Credentials");
        return;
    }

    if (isNaN(amounttoout) || amounttoout <= 0) {
        alert("Please enter a valid amount");
        return;
    }
    let newAmount =  availableamount - amounttoout;
    document.getElementById("availableamount").innerText = newAmount;
    alert("Cash Out Successful");
});
});

let transfer=document.getElementById("transfercard");
transfer.addEventListener('click',function() {
    
togglecolor("transfercard");
  toggle("transfer");

let btntransfer=document.getElementById("btntransfer");

btntransfer.addEventListener('click',function() {
    let amounttotransfer= getValue("amounttotransfer");
    let availableamount=parseInt(document.getElementById("availableamount").innerText);
    let usernum = document.getElementById("usernum").value;
    let transferpin = document.getElementById("transferpin").value;
let newTrans = {
    name: "Transfer",
    date: new Date().toLocaleTimeString()
};
trans.unshift(newTrans);

    if (usernum.length !== 11 || transferpin.length !== 4) {
        alert("Invalid Credentials");
        return;
    }

    if (isNaN(amounttotransfer) || amounttotransfer <= 0) {
        alert("Please enter a valid amount");
        return;
    }
    let newAmount =  availableamount - amounttotransfer;
    document.getElementById("availableamount").innerText = newAmount;
    alert("Transfer Successful");
});
});


let paymoney=document.getElementById("paymoneycard");
paymoney.addEventListener('click',function() {
    togglecolor("paymoneycard");

 toggle("paymoney");
});
let btnpay=document.getElementById("btnpay");

btnpay.addEventListener('click',function() {
    let amounttopay= getValue("amounttopay");
    let availableamount=parseInt(document.getElementById("availableamount").innerText);
    let paypin = document.getElementById("paypin").value;
    if (paypin.length !== 4) {
        alert("Invalid Credentials");
        return;
    }
let newTrans = {
    name: "Pay Money",
    date: new Date().toLocaleTimeString()
};
trans.unshift(newTrans);

    if (isNaN(amounttopay) || amounttopay <= 0) {
        alert("Please enter a valid amount");
        return;
    }
    let newAmount =  availableamount-amounttopay;
    document.getElementById("availableamount").innerText = newAmount;
    alert("Pay Bill Successful");
});



let getbonus=document.getElementById("getbonuscard");
getbonus.addEventListener('click',function() {
    togglecolor("getbonuscard");

 toggle("getbonus");
});
let btnbonus=document.getElementById("btnbonus");

btnbonus.addEventListener('click',function() {
    let getbonus=document.getElementById("bonusnum").value
    let availableamount=parseInt(document.getElementById("availableamount").innerText);
    
 let newTrans = {
    name: "Get Bonus",
    date: new Date().toLocaleTimeString()
};
trans.unshift(newTrans);

    if (getbonus.length !== 4) {
        alert("Invalid Credentials");
        return;
    }


    let newAmount =  availableamount+1000;
    document.getElementById("availableamount").innerText = newAmount;
    alert("Get Bonus Successful");
});

let transition=document.getElementById("transitioncard");
transition.addEventListener('click',function() {
  toggle("transition");
  togglecolor("transitioncard");
  let tran=document.getElementById("trans");
  tran.innerHTML="";
 for(let i=0;i<trans.length;i++)
 {
    tran.innerHTML+= ` <div class="flex gap-26 lg:gap-120 p-4 mb-4 bg-blue-50  justify-between items-center">
<div class="flex gap-2 justify-center items-center">
    <div class="p-2 bg-gray-200 rounded-full">
            <img src="assets/wallet1.png" alt="" srcset="" class="w-[30px]">
            </div>
            <div>
                 <p class="font-bold">${trans[i].name}</p>
                <p>${trans[i].date}</p>
            
            </div>
            </div>
             
        <div>
            <p><i class="fa-solid fa-ellipsis-vertical"></i></p>
        </div>
   </div>`
    
 }


});


let logout=document.getElementById("logout");
logout.addEventListener('click',function()
{
window.location.href="index.html";
alert("Succesfully Logging Out")
});

