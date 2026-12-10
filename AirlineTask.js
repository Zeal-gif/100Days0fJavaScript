const seats = [];

const prompt = require("prompt-sync")();

while (true) {

    let airline = prompt(`
        Enter your airline:
        Please type 1 for First class
        Please type 2 for Economy
        Input 0 to exit
    `);

    switch (airline) {

case "1":
for (let count = 0; count < 5; count++) {

    if (seats[count] === undefined) {
        seats[count] = airline;

        console.log("Assigned \n Seat Number: " + (count + 1));

        break;
    }
}

if (seats[4] !== undefined) {

userChoice = prompt(
    "First Class is Full\nDo you mind if I assign you a seat in Economy? "
);

if (userChoice === "yes") {

    for (let count = 5; count < 10; count++) {

        if (seats[count] === undefined) {
            seats[count] = airline;

            console.log("You have been assigned an Economy seat. Seat Number: " + (count + 1));

            break;
        }
    }
}
}

break;

case "2":
for (let count = 5; count < 10; count++) {

if (seats[count] === undefined) {
seats[count] = airline;

console.log("Assigned Economy Seat Number: " + (count + 1));

break;
}
}

if (seats[9] !== undefined) {

userChoice = prompt(
"Economy Class is Full\nDo you mind if I assign you a seat in First class? "
);

if (userChoice === "yes") {

for (let count = 0; count < 5; count++) {

    if (seats[count] === undefined) {
        seats[count] = airline;

        console.log("You have been assigned a First Class seat. Seat Number: " + (count + 1));

        break;
    }
}
}
}

break;
}

    if (airline === "0") {
        break;
    }
}
