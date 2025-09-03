// Opgave 1
// Skriv en funktion sum, der tager et array af tal som input
// og returnerer summen af tallene og skal kunne kaldes som nedenstående

let myArray = [1,2,3,4];

function sum() {
    return myArray.reduce((addedValue,currentValue) => addedValue + currentValue)
};


