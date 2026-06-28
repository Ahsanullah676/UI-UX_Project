function calculateBMI(){

    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    if(height==="" || weight===""){
        alert("Please enter height and weight.");
        return;
    }

    let h = height / 100;

    let bmi = (weight / (h*h)).toFixed(1);

    document.getElementById("result").innerHTML =
    "Your BMI: " + bmi;

    document.getElementById("bmiResult").innerHTML = bmi;
}

// Read saved records from Local Storage
let records = JSON.parse(localStorage.getItem("healthRecords")) || [];

document.getElementById("records").innerHTML = records.length;