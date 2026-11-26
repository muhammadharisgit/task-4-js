
// Q1 Shopping Bill Calculator
console.log("===== Q1 =====");

let shirt = 1500;
let trousers = 2500;
let bill = shirt + trousers;
let discount = 0;

if (bill >= 3000) {
    discount = bill * 10 / 100;
}

console.log("Original Bill:", bill);
console.log("Discount:", discount);
console.log("Final Bill:", bill - discount);


// Q2 Student Result Checker
console.log("===== Q2 =====");

let cs = 75;
let math = 80;
let english = 65;

let total = cs + math + english;
let percentage = total / 300 * 100;

console.log("Total Marks:", total);
console.log("Percentage:", percentage);

if (percentage >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}


// Q3 Electricity Bill Calculator
console.log("===== Q3 =====");

let units = 150;
let electricityBill;

if (units <= 100) {
    electricityBill = units * 10;
} else {
    electricityBill = 1000 + (units - 100) * 15;
}

console.log("Units:", units);
console.log("Bill:", electricityBill);


// Q4 ATM Withdrawal System
console.log("===== Q4 =====");

let balance = 20000;
let withdraw = 5000;

if (withdraw > 0 && withdraw <= balance) {
    balance = balance - withdraw;
    console.log("Remaining Balance:", balance);
} else {
    console.log("Invalid Amount");
}


// Q5 Multiplication Table
console.log("===== Q5 =====");

let number = 5;

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + number * i);
}


// Q6 Movie Ticket Booking
console.log("===== Q6 =====");

let age = 20;
let student = true;
let ticket = 0;
let ticketDiscount = 0;

if (age < 12) {
    ticket = 300;
} else if (age < 60) {
    ticket = 600;

    if (student == true) {
        ticketDiscount = ticket * 10 / 100;
    }
} else {
    ticket = 400;
}

console.log("Ticket Price:", ticket);
console.log("Discount:", ticketDiscount);
console.log("Final Price:", ticket - ticketDiscount);


// Q7 Employee Salary and Bonus
console.log("===== Q7 =====");

let salary = 50000;
let rating = 5;
let years = 6;
let bonus = 0;

if (rating == 5 && years >= 5) {
    bonus = salary * 20 / 100;
} else if (rating == 4 && years >= 3) {
    bonus = salary * 15 / 100;
} else if (rating == 3 && years >= 2) {
    bonus = salary * 10 / 100;
}

console.log("Basic Salary:", salary);
console.log("Bonus:", bonus);
console.log("Final Salary:", salary + bonus);


// Q8 Food Delivery System
console.log("===== Q8 =====");

let order = 2500;
let distance = 8;
let delivery = 0;

if (order < 2000) {
    delivery = 100;
}

if (distance > 5) {
    delivery = delivery + (distance - 5) * 20;
}

console.log("Food Amount:", order);
console.log("Delivery Charges:", delivery);
console.log("Total Bill:", order + delivery);


// Q9 ATM Daily Transaction Limit
console.log("===== Q9 =====");

let limit = 50000;
let withdrawn = 0;
let requests = [10000, 15000, 20000, 10000, 0];

for (let i = 0; i < requests.length && withdrawn < limit; i++) {
    let amount = requests[i];

    if (amount == 0) {
        break;
    } else if (amount < 0) {
        console.log("Negative Amount Not Allowed");
    } else if (amount > limit - withdrawn) {
        console.log("Daily Limit Exceeded");
    } else {
        withdrawn = withdrawn + amount;
        console.log("Withdrawal Successful:", amount);
    }
}

console.log("Total Withdrawn:", withdrawn);
console.log("Remaining Limit:", limit - withdrawn);


// Q10 Smart Parking Fee Calculator
console.log("===== Q10 =====");

let parkingHours = [2, 4, 6, 3, 0];
let revenue = 0;

for (let i = 0; i < parkingHours.length; i++) {
    let hours = parkingHours[i];

    if (hours == 0) {
        break;
    }

    let fee = 0;

    if (hours <= 2) {
        fee = hours * 50;
    } else if (hours <= 5) {
        fee = 100 + (hours - 2) * 30;
    } else {
        fee = 190 + (hours - 5) * 20;
    }

    revenue = revenue + fee;
    console.log("Hours:", hours, "Parking Fee:", fee);
}

console.log("Total Revenue:", revenue);


// Q11 Scholarship Eligibility
console.log("===== Q11 =====");

let marksPercentage = 85;
let income = 60000;
let fee = 100000;
let scholarship = 0;

if (marksPercentage >= 90 && income < 50000) {
    scholarship = 100;
} else if (marksPercentage >= 80 && income < 70000) {
    scholarship = 50;
} else if (marksPercentage >= 70 && income < 40000) {
    scholarship = 25;
}

let scholarshipAmount = fee * scholarship / 100;

console.log("Scholarship:", scholarship + "%");
console.log("Scholarship Amount:", scholarshipAmount);
console.log("Remaining Fee:", fee - scholarshipAmount);


// Q12 Supermarket Inventory
console.log("===== Q12 =====");

let stock = 100;
let price = 500;
let sold = 0;
let sales = 0;
let purchases = [10, 15, 20, 5, 0];

for (let i = 0; i < purchases.length && stock > 0; i++) {
    let quantity = purchases[i];

    if (quantity == 0) {
        break;
    } else if (quantity < 0) {
        console.log("Invalid Quantity");
    } else if (quantity > stock) {
        console.log("Not Enough Stock");
    } else {
        let purchaseBill = quantity * price;
        stock = stock - quantity;
        sold = sold + quantity;
        sales = sales + purchaseBill;

        console.log("Purchase Bill:", purchaseBill);
        console.log("Remaining Stock:", stock);
    }
}

console.log("Total Units Sold:", sold);
console.log("Remaining Stock:", stock);
console.log("Total Revenue:", sales);


// Q13 Hospital Patient Billing
console.log("===== Q13 =====");

let patientDays = [2, 3, 1, 0];
let roomTypes = ["General", "Private", "Semi-Private"];
let hospitalRevenue = 0;

for (let i = 0; i < patientDays.length; i++) {
    let days = patientDays[i];

    if (days == 0) {
        break;
    }

    let roomCharge = 0;

    if (roomTypes[i] == "General") {
        roomCharge = days * 2000;
    } else if (roomTypes[i] == "Semi-Private") {
        roomCharge = days * 3500;
    } else if (roomTypes[i] == "Private") {
        roomCharge = days * 5000;
    }

    let tests = 1500;
    let medicines = 2000;
    let emergency = 3000;

    let patientBill = roomCharge + tests + medicines + emergency;
    hospitalRevenue = hospitalRevenue + patientBill;

    console.log("Patient:", i + 1);
    console.log("Room Charges:", roomCharge);
    console.log("Patient Bill:", patientBill);
}

console.log("Hospital Revenue:", hospitalRevenue);


// Q14 Mobile Data Usage
console.log("===== Q14 =====");

let packageData = 10;
let consumed = 0;
let dailyUsage = [1, 1, 2, 1, 1, 2, 2];

for (let i = 0; i < dailyUsage.length && packageData > 0; i++) {
    let usage = dailyUsage[i];

    if (usage < 0) {
        console.log("Invalid Usage");
    } else if (usage > packageData) {
        console.log("Usage Exceeds Package");
    } else {
        consumed = consumed + usage;
        packageData = packageData - usage;
    }
}

console.log("Total Data Consumed:", consumed, "GB");
console.log("Remaining Data:", packageData, "GB");

if (consumed < 5) {
    console.log("Low Usage");
} else if (consumed <= 8) {
    console.log("Moderate Usage");
} else if (consumed < 10) {
    console.log("High Usage");
} else {
    console.log("Package Exhausted");
}


// Q15 University Examination Performance
console.log("===== Q15 =====");

let studentMarks = [90, 85, 75, 60, 45, 95, 80, 55, 70, 40];

let classTotal = 0;
let highest = studentMarks[0];
let lowest = studentMarks[0];

let excellent = 0;
let veryGood = 0;
let good = 0;
let fail = 0;
let passed = 0;

for (let i = 0; i < studentMarks.length; i++) {
    let mark = studentMarks[i];
    let category;

    if (mark >= 85) {
        category = "Excellent";
        excellent++;
    } else if (mark >= 70) {
        category = "Very Good";
        veryGood++;
    } else if (mark >= 50) {
        category = "Good";
        good++;
    } else {
        category = "Fail";
        fail++;
    }

    console.log("Student:", i + 1, "Marks:", mark, "Category:", category);

    classTotal = classTotal + mark;

    if (mark > highest) {
        highest = mark;
    }

    if (mark < lowest) {
        lowest = mark;
    }

    if (mark >= 50) {
        passed++;
    }
}

let average = classTotal / 10;
let passPercentage = passed / 10 * 100;

console.log("Total Marks:", classTotal);
console.log("Class Average:", average);
console.log("Excellent:", excellent);
console.log("Very Good:", veryGood);
console.log("Good:", good);
console.log("Fail:", fail);
console.log("Highest Marks:", highest);
console.log("Lowest Marks:", lowest);
console.log("Pass Percentage:", passPercentage + "%");

console.log("Students Above Average:");

for (let i = 0; i < studentMarks.length; i++) {
    if (studentMarks[i] > average) {
        console.log("Student Number:", i + 1);
    }
}

if (average >= 85) {
    console.log("Excellent Class Performance");
} else if (average >= 70) {
    console.log("Good Class Performance");
} else if (average >= 50) {
    console.log("Satisfactory Class Performance");
} else {
    console.log("Poor Class Performance");
}

console.log("===== ASSIGNMENT COMPLETED =====");
