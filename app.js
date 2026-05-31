
/*===================================================== */


// function calculateSalary(emprate,totalh){
//     console.log(employeeRate)
//     return employeeRate*totalHours
// }



// let userInput = prompt("Enter Employee Name")
// let employeeRate = +prompt("Hourly rate of " + userInput + " : ")
// let totalHours = +prompt("Enter total hour work : ")
// let salary = calculateSalary(employeeRate,totalHours)

// document.write("Salary of person  " + userInput + " : " + salary)





/*================================================== */




// function calculateSalary(emprate, totalh) {
//   return emprate * totalh;
// }

// function UserInputfunc() {
//   var userInput = prompt("Enter Employee Name");
//   var employeeRate = +prompt("Hourly rate of " + userInput + " :");
//   var totalHours = +prompt("enter total hour work : ");
//   var salary = calculateSalary(employeeRate, totalHours);
//   ShowAlldata(userInput, employeeRate, totalHours, salary);
// }

// function ShowAlldata(name, rate, totalhours, sal) {
//   document.write(`<h1>employee Name : ${name}</h1>
//     <h1>employee Hourly Rate : ${rate}</h1>
//     <h1>total hours work : ${totalhours}</h1>
//     <h1>salaRY : ${sal}</h1>`);
// }

// function TotalEmployee(){
//     var totalEmp = +prompt("Enter no of total employee")
//     for(var i=0;i<totalEmp;i++){
//         UserInputfunc()
//     }
// } 


// TotalEmployee()


// /*================================================== */






// var OrderNo = 0;
// function CheckItem(item) {
//   if (item.toString().toLowerCase() == "cake") {
//     return 200;
//   } else if (item.toString().toLowerCase() == "burger") {
//     return 350;
//   } else if (item.toString().toLowerCase() == "cold drink") {
//     return 150;
//   }
//   return 0;
// }

// function CheckRate(itemprice, quantity) {
//   return itemprice * quantity;
// }

// function CustomerDetails() {
//   var name = prompt("Enter Your Name");
//   OrderNo = OrderNo + 1;

//   var orderItems = [];
//   var orderQuantity = [];

//   var orderItem = +prompt("Enter no of  Order Item : ");
//   var orderPrice = 0;
//   for (var i = 0; i < orderItem; i++) {

    
//     var item = prompt("Enter Item Name");
    
//     var itemPrice = CheckItem(item); //check item present if present return price item
    
//     if (itemPrice == 0) { //
//       alert("Item not avaiable");
//     } else {
//       var itemQuantity = prompt("enter quantity"); //qunatity 

//       var rate = CheckRate(itemPrice, itemQuantity); //function price 
    
//       orderPrice = orderPrice + rate; //price
//       alert(orderPrice);

//       orderItems.push(item); //item
//       orderQuantity.push(itemQuantity);//quantity
//           }
//   }
//   CalculateBill(OrderNo, name, orderPrice, orderItems, orderQuantity);
// }

// function CalculateBill(
//   orderNo,
//   customerName,
//   price,
//   orderItems,
//   orderQuantity,
// ) {
//   document.getElementById("test").innerHTML +=
//     `<h1>customer Name : ${customerName}</h1>
//         <h1>order No : ${orderNo} </h1>
//        <h1> total bill : ${price} </h1>  
//        `;
//   for (var i = 0; i < orderItems.length; i++) {
//     document.getElementById("test").innerHTML +=`
//     <H1>Order Item Namec   : ${orderItems[i]}</h1>
//     <H1>Order qauantity : ${orderQuantity[i]}</h1>
  
//     `
//   }
//    document.getElementById("test").innerHTML +='<hr/>'
// }




/*===========================================================*/


// its task 

// var date = new Date("31 may 2020")
// document.write(date)



/*========================================================================== */


// its task




// var date = new Date()

// date.setHours(18)

// document.write(date)



/*======================================================================================== */










//      air-for-share
// How it works Download Upgrade Feedback Login / Register
// Text
/*==================================================================== */
// <style>
// *{
//     margin:0;
//     padding:0;
//     box-sizing:border-box;
//     font-family:Arial, Helvetica, sans-serif;
// }

// body{
//     background:#f4f6f9;
//     padding:20px;
// }

// .container{
//     display:flex;
//     gap:20px;
// }

// .sidebar{
//     width:300px;
//     background:white;
//     padding:20px;
//     border-radius:12px;
//     box-shadow:0 0 15px rgba(0,0,0,0.1);
//     height:fit-content;
// }

// .sidebar h2{
//     text-align:center;
//     margin-bottom:15px;
//     color:#28a745;
// }

// .history-card{
//     background:#f8f9fa;
//     padding:12px;
//     border-radius:10px;
//     margin-bottom:10px;
//     cursor:pointer;
//     border:1px solid #ddd;
//     transition:0.3s;
// }

// .history-card:hover{
//     background:#e9ecef;
//     transform:translateY(-2px);
// }

// .history-card h4{
//     color:#28a745;
//     margin-bottom:5px;
// }

// .main{
//     flex:1;
// }

// button{
//     padding:12px 25px;
//     border:none;
//     border-radius:8px;
//     background:#28a745;
//     color:white;
//     font-size:18px;
//     cursor:pointer;
// }

// button:hover{
//     background:#218838;
// }

// .receipt{
//     width:100%;
//     max-width:650px;
//     margin-top:20px;
//     background:white;
//     border-radius:12px;
//     padding:25px;
//     box-shadow:0 0 15px rgba(0,0,0,0.15);
// }

// .receipt h2{
//     text-align:center;
//     color:#28a745;
// }

// .info{
//     margin-top:15px;
// }

// .item{
//     margin-top:15px;
//     padding:12px;
//     border:1px solid #ddd;
//     border-radius:8px;
//     background:#fafafa;
// }

// .item h3{
//     margin-bottom:10px;
// }

// .item p{
//     margin:5px 0;
// }

// .summary{
//     margin-top:20px;
//     text-align:right;
// }

// .summary h2{
//     color:#e63946;
// }
// ===========================================================

// <body>

// <div class="container">

//     <div class="sidebar">
//         <h2>Order History</h2>
//         <div id="history"></div>
//     </div>

//     <div class="main">
//         <button onclick="createOrder()">Create Order</button>

//         <div id="result">
//             <div class="receipt">
//                 <h2>Welcome</h2>
//                 <p style="text-align:center;margin-top:10px;">
//                     Click "Create Order" to generate a new bill.
//                 </p>
//             </div>
//         </div>
//     </div>

// </div>

// ==================================================


// let orders = [];

// function getPrice(item) {
//   item = item.toLowerCase();

//   if (item === "cake") {
//     return 200;
//   } else if (item === "burger") {
//     return 350;
//   } else if (item === "cold drink") {
//     return 150;
//   } else if (item === "pizza") {
//     return 500;
//   }

//   return 0;
// }

// function createOrder() {
//   const orderNo = Math.floor(Math.random() * 100000);

//   const customerName = prompt("Enter Customer Name");

//   if (!customerName) {
//     return;
//   }

//   const totalItems = +prompt("How many items do you want to order?");

//   let grandTotal = 0;

//   let bill = `
//     <div class="receipt">

//         <h2>Restaurant Receipt</h2>

//         <div class="info">
//             <p><strong>Customer:</strong> ${customerName}</p>
//             <p><strong>Order No:</strong> ${orderNo}</p>
//             <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
//         </div>

//         <hr>
//     `;

//   for (let i = 1; i <= totalItems; i++) {
//     const item = prompt(
//       `Enter Item ${i}

// Available Items:
// Cake
// Burger
// Cold Drink
// Pizza`,
//     );

//     const quantity = +prompt(`Enter Quantity of ${item}`);

//     const price = getPrice(item);

//     const total = price * quantity;

//     grandTotal += total;

//     bill += `
//         <div class="item">
//             <h3>${item}</h3>
//             <p><strong>Price:</strong> Rs.${price}</p>
//             <p><strong>Quantity:</strong> ${quantity}</p>
//             <p><strong>Item Total:</strong> Rs.${total}</p>
//         </div>
//         `;
//   }

//   let discount = 0;
//   let discountMessage = "No Discount";

//   if (grandTotal >= 1000) {
//     discount = grandTotal * 0.1;
//     discountMessage = "10% Discount Applied";
//   }

//   const finalTotal = grandTotal - discount;

//   bill += `
//     <hr>

//     <div class="summary">
//         <p><strong>Sub Total:</strong> Rs.${grandTotal}</p>
//         <p><strong>${discountMessage}</strong></p>
//         <p><strong>Discount:</strong> Rs.${discount.toFixed(0)}</p>
//         <h2>Final Total: Rs.${finalTotal.toFixed(0)}</h2>
//     </div>

// </div>
// `;

//   document.getElementById("result").innerHTML = bill;

//   orders.push({
//     orderNo: orderNo,
//     customer: customerName,
//     finalTotal: finalTotal,
//     billHTML: bill,
//   });

//   showHistory();
// }

// function showHistory() {
//   let historyHTML = "";

//   for (let i = orders.length - 1; i >= 0; i--) {
//     historyHTML += `
//         <div class="history-card" onclick="openBill(${i})">
//             <h4>Order #${orders[i].orderNo}</h4>
//             <p>${orders[i].customer}</p>
//             <p>Total: Rs.${orders[i].finalTotal}</p>
//         </div>
//         `;
//   }

//   document.getElementById("history").innerHTML = historyHTML;
// }

// function openBill(index) {
//   document.getElementById("result").innerHTML = orders[index].billHTML;
// }
// Clear Copy
// © 2011-2026 AirForShare.com
// Made in BirdsCorp.com with
 
