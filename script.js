function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Escolhe entre um coração ou um brilho aleatório
    heart.innerText = Math.random() > 0.5 ? '❤️' : '✨';
    
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);