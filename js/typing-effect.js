document.addEventListener('DOMContentLoaded', function () {
    const typingElement = document.getElementById('typing');
    const typingWrapper = document.querySelector('.typing-wrapper');
    if (!typingElement) return;

    const phrases = [
        "I am a Software Engineer",
        "I am Full Stack Engineer",
        "I am a Freelancer",
        "I am a Software Instructor",
        "I am a Python Developer",
        "I am a .NET Developer"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 70;

    // Create cursor element
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    cursor.innerHTML = '|';
    // typingElement.appendChild(cursor);

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Deleting one character
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            typingElement.appendChild(cursor);

            charIndex--;
            typingSpeed = 30;
        } else {
            // Typing one character
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            typingElement.appendChild(cursor);
            charIndex++;
            // Slightly randomized typing speed for realism
            typingSpeed = 55 + Math.random() * 25;
        }

        // Logical transitions
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Phrase complete, pause then start deleting
            isDeleting = true;
            typingSpeed = 900; 
        } else if (isDeleting && charIndex === 0) {
            // Deletion complete, wait then move to next phrase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 180;
        }

        setTimeout(type, typingSpeed);
    }

    // Clear initial content and start typing after a short delay
    typingElement.textContent = '';
    setTimeout(type, 500);
});
