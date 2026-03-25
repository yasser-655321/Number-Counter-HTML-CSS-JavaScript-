// Set Intitial Value
let count = 0;

// Bringing the item that displays the number
const value = document.querySelector("#value");

// Bringing all buttons that has class="btn"
const btns = document.querySelectorAll(".btn");

// forEach will make an event for every button
btns.forEach(function (btn) {

    // If a user clicked, execute the code
    btn.addEventListener("click", function (e) {

        // Knowing which button clikced
        const styles = e.currentTarget.classList;
        // e : event
        // e.currentTarget : always refer to the button that has the event on it
        // currentTarget : the button itself
        // classList : all it's classes
        /*
            Example: if user clicked on: <button class="btn increase">
            the outcome is: styles = ["btn", "increase"]
        */

            // checking the button type
            // If button contains a class="decrease" then decrease 1
        if (styles.contains("decrease")) {
            count--;

            // If class="increase" then increase 1 
        } else if (styles.contains("increase")) {
            count++;

        } 
        else if (styles.contains("double")) {
            count *= 2;
        }
        // Else make a reset, return it to 0
        else {
            count = 0;
        }

        // If the numbers is positive make it green
        if (count > 0) {
            value.style.color = "green";
        }

        // If the number is negative make it red
        if (count < 0) {
            value.style.color = "red";
        }

        // If the number is 0 make it black
        if (count === 0) {
            value.style.color = "black";
        }

        // Display the new value to the user
        value.textContent = count;
    });
});