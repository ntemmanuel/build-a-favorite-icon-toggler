// Corrected code
document.addEventListener("DOMContentLoaded", () => {
    // 1. Change to querySelectorAll to get all elements
    const buttons = document.querySelectorAll('.favorite-icon');
    
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            button.classList.toggle('filled');
            
            // 2. Added missing semicolon after toggle
            if(button.classList.contains('filled')){
                button.innerHTML = '❤';
            } else {
                button.innerHTML = '♡';
            }
        });
    });
});
