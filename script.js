document.addEventListener('DOMContentLoaded', () => {
    const lamp = document.getElementById('loginLamp');
    const hintMsg = document.getElementById('hint');

    // Attach click listener to lamp object
    lamp.addEventListener('click', () => {
        // Toggle light blowing effect class onto body
        document.body.classList.toggle('lamp-on');

        // Hide help hint text on interaction
        if (hintMsg) {
            hintMsg.style.opacity = '0';
        }
    });
});