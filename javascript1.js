let studentName = "Balachandar";
let science = 85;
let social = 90;
let maths = 95;


let totalMarks = science + social + maths;
let avgMarks = totalMarks / 3;


console.log(studentName);
console.log(science);
console.log(social);
console.log(maths);
console.log(totalMarks);
console.log(avgMarks);


console.log(studentName, science, social, maths, totalMarks, avgMarks);


console.log("Student Name: " + studentName);
console.log("Science Marks: " + science);
console.log("Social Marks: " + social);
console.log("Maths Marks: " + maths);
console.log("Total Marks: " + totalMarks);
console.log("Average Marks: " + avgMarks);


console.log("Hey " + studentName + ", your Social marks: " + social +
    ", Science marks: " + science +
    ", Maths marks: " + maths +
    ", Total marks: " + totalMarks +
    ", Average marks: " + avgMarks);

console.log('Hey ${studentName}, your Social marks: ${social}, Science marks: ${science}, Maths marks: ${maths}, Total marks: ${totalMarks}, Average marks: ${avgMarks}');






let name = "Balu";
let totalStudents = 3;
let totalChocolates = 10;

let eachGets = Math.floor(totalChocolates / totalStudents);
let remaining = totalChocolates % totalStudents;

console.log(name);
console.log(totalStudents);
console.log(totalChocolates);
console.log(eachGets);
console.log(remaining);


console.log(name, totalStudents, totalChocolates, eachGets, remaining);
console.log("Hey " + name + ", total chocolates: " + totalChocolates);
console.log("Total students: " + totalStudents);
console.log("Each student gets: " + eachGets);
console.log("Remaining chocolates: " + remaining);


console.log("Hey " + name + ", total chocolates: " + totalChocolates +
    ", students: " + totalStudents +
    ", each student gets: " + eachGets +
    ", remaining chocolates: " + remaining);


console.log('Hey ${name}, total chocolates: ${totalChocolates}, students: ${totalStudents}, each student gets: ${eachGets}, remaining chocolates: ${remaining}');




let customerName = "raz";
let itemName = "Laptop";
let quantity = 2;
let pricePerItem = 45000;
let taxRate = 18; // 18%
let discount = 10; // 10%

let totalPrice = quantity * pricePerItem;
let taxAmount = (taxRate / 100) * totalPrice;
let discountAmount = (discount / 100) * totalPrice;
let priceAfterDiscount = totalPrice - discountAmount;
let netAmount = priceAfterDiscount + taxAmount;

console.log(customerName);
console.log(itemName);
console.log(quantity);
console.log(pricePerItem);
console.log(totalPrice);
console.log(taxAmount);
console.log(discountAmount);
console.log(priceAfterDiscount);
console.log(netAmount);

console.log(customerName, itemName, quantity, pricePerItem, totalPrice, taxAmount, discountAmount, priceAfterDiscount, netAmount);

console.log("Customer Name: " + customerName);
console.log("Item Name: " + itemName);
console.log("Quantity: " + quantity);
console.log("Price per Item: ₹" + pricePerItem);
console.log("Total Price: ₹" + totalPrice);
console.log("Tax Amount (18%): ₹" + taxAmount);
console.log("Discount (" + discount + "%): ₹" + discountAmount);
console.log("Price After Discount: ₹" + priceAfterDiscount);
console.log("Net Amount to Pay: ₹" + netAmount);

console.log("Hey " + customerName + ", you bought " + quantity + " " + itemName + "(s) at ₹" + pricePerItem +
    ". Total: ₹" + totalPrice +
    ", Tax: ₹" + taxAmount +
    ", Discount: ₹" + discountAmount +
    ", Final Amount: ₹" + netAmount);

console.log('Hey ${customerName}, you purchased ${quantity} ${itemName}(s) at ₹${pricePerItem} each. Total: ₹${totalPrice}, Tax: ₹${taxAmount}, Discount: ₹${discountAmount}, Final Amount: ₹${netAmount}');
