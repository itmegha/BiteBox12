// console.log("BiteBox javascript is working!!!");
// let restaurantName = "BiteBox";
// alert("Welcome to "+restaurantName);

// let customerName = prompt("Welcome to "+restaurantName+" What is your name?");
// alert("Hello "+customerName+" Welcome to BiteBox");

// let exploremenu = confirm("Would you like to explore our menu?")
// if(exploremenu){
//     alert("Great lets explore our menu");
// }
// else{
//     alert("No problem you can explore anytime");
// }

// let category = prompt(`Choose BiteBox category to explore
//        1.Pizza
//        2.Burger
//        3.Pasta
//        4.Dessert
//     `);
// switch(category){
//     case "1": alert("You selected Pizza");
//              break;
//     case "2": alert("You selected Burger");
//              break;
//     case "3": alert("You selected Pasta");
//              break;
//     case "4": alert("You selected Dessert");
//              break;
//     default : alert("Invalid choice");
// }
// for(let i=1;i<=3;i++){
//     let food = prompt("Enter food item"+i);
//     let quantity = prompt("Enter quantity for "+food);
//     alert(`Food ${food} Quantity ${quantity}`);
// }

function calculateItemTotal(price,quantity){
    return price*quantity;
}

function calculateSubtotal(){
    let subTotal = 0;
    let cartRow = document.querySelectorAll("#shopping-cart tbody tr");

    cartRow.forEach((row)=>{
       let priceText = row.children[3].textContent;
        let price = parseFloat(priceText.replace("₹",""));
        let quantityText = document.querySelector(".quantity-box span").textContent;
        let quantity = parseInt(quantityText);
        let itemTotal = calculateItemTotal(price,quantity);
        subTotal+=itemTotal;
    })

    return subTotal;
}

function calculateDeliveryCharges(subTotal){
    if(subTotal===0)
        return 0;
    return 40;
}
function calculatePackagingCharges(subTotal){
    if(subTotal===0)
        return 0;
    return 20;
}

function calculateDiscount(subTotal){
    if(subTotal>500)
        return subTotal * 0.10;
    return 0;
}

function calculateTotal(subTotal,deliveryCharge,packagingCharge,discount){
     return subTotal+deliveryCharge+packagingCharge+discount;
}

function updateOrderSummery(){
     let subTotalEle = document.getElementById("subtotal-amount");
     if(!subTotalEle){
        return;
     }

     let subTotal = calculateSubtotal();
     let deliveryCharge = calculateDeliveryCharges(subTotal);
     let packagingCharge = calculatePackagingCharges(subTotal);
     let discount = calculateDiscount(subTotal);
     let totalAmount = calculateTotal(subTotal,deliveryCharge,packagingCharge,discount);

     document.getElementById("subtotal-amount").textContent = "₹"+subTotal.toFixed(2);
     document.getElementById("delivery-amount").textContent = "₹"+deliveryCharge.toFixed(2);
     document.getElementById("packaging-amount").textContent = "₹"+packagingCharge.toFixed(2);
     document.getElementById("discount-amount").textContent = "-₹"+discount.toFixed(2);
     document.getElementById("total-amount").textContent = "₹"+totalAmount.toFixed(2);
}
updateOrderSummery();
