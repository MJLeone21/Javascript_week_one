// The purpose of n object is to store info about one thing. its a customer, its a car
// The purpose of an array is to store info of many things.  How many cars are they, How many customers are they.
//The purpose of a function is to perform an action.

let customer = {
    Name: "Nakayiwa Patience",
    Gendar: "female",
    carType: "small car",
    vehiclePlates: "UA 275CD",
    phoneNumber: "0787962385"
}
// Line 13 to 33 is a complex type array
let customers = [{
    Name: "Nakayiwa Patience",
    Gendar: "female",
    carType: "small car",
    vehiclePlates: "UA 275CD",
    phoneNumber: "0787962385"
},
 {
    Name: "Mulungi Jolene",
    Gendar: "female",
    carType: "small car",
    vehiclePlates: "UA 285CD",
    phoneNumber: "0787967385"
},
 {
    Name: "Angel Lisa",
    Gendar: "female",
    carType: "small car",
    vehiclePlates: "UA 273CD",
    phoneNumber: "0787962395"
}
]
// Line 34 is a simple array methond.
let javascriptClass = ["Joshua", "Shatrah", "sabra", "Angel"];
let eastAfricanCountries = ["Uganda", "Kenya", "Tz", "Congo"]
let numbers = [1, 3, 5, 8]

let rectangle = {
    length: 10,
    width: 5
}

let person = {
    firstName: "Michael",
    otherName: "Mwesigwa",
    isMarried: false,
    age: 24,
    skills: ["HTML", "CSS", "Python", "Javascript"]

}

function takeAttendance() {
    console.log("attendance taken")
}
function assignTechnician() {
    console.log("technician assigned")
}
function serviceCar() {
    console.log("car serviced")
}
function carStart() {
    console.log("Vroom")
}
function calculateBill(services, labourCharge) {  // This is for calculating total bill
    return services + labourCharge
}
function doctor(services, drugs) {

}
let car = {
    brand: "mercedes",
    model: "GLE 45O",
    plates: "UA 678HD",
    startEngine() {
        console.log("vroom")
    }
}