function convertToCelsius(fahrenheit) {
    return (fahrenheit - 32) * (5 / 9); 
}

function describeTemperature (fahrenheit) {
    const celsius = convertToCelsius(fahrenheit);

    if (celsius < 0) {
        return "very cold";
    } else if (celsius < 20) {
        return "cold";
    } else if (celsius < 30) {
        return "warm";
    } else if (celsius < 40) {
        return "hot";
    } else {
        return "very hot";
    }
}

let fahrenheit = Number(prompt("What is the temperature in fahrenheit: "));

let celsius = convertToCelsius(fahrenheit);
let description = describeTemperature(fahrenheit);

alert(
    "That is " + celsius + "°C, which is " + description + "."
);