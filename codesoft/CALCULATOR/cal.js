// script.js
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let input = '';
let result = null;

// Add event listeners to all buttons
buttons.forEach(btn => {
    btn.addEventListener('click', function() {
        const value = this.getAttribute('data-value');
        
        if (value === 'C') {
            input = '';
            display.value = '';
        } else if (value === '=') {
            try {
                result = eval(input);
                display.value = result;
                input = result.toString();
            } catch {
                display.value = 'Error';
                input = '';
            }
        } else {
            input += value;
            display.value = input;
        }
    });
});
