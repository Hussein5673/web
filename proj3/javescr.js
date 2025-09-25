function temperature() {
    var c = parseFloat(document.getElementById('Celsius').value); // Get the Celsius value
    var f = (c * 9/5) + 32; // Convert to Fahrenheit
    document.getElementById('Farenheit').value = f.toFixed(2); // Set the Fahrenheit value
}


function weight() {
    var kg = document.getElementById('Kilo').value; // Correct 'value' spelling
    var p = kg * 2.205; // Convert kilograms to pounds (more accurate multiplier)
    document.getElementById('Pounds').value = p; // Correct 'value' spelling
}

function distance() {
    var km = document.getElementById('Km').value; // Correctly get the value
    var m = km * 0.62137; // Convert kilometers to miles
    document.getElementById('Miles').value = m; // Set the result
}
