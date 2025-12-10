 const lamp = document.getElementById('lamp');
    const button = document.getElementById('toggleBtn');

    button.addEventListener('click', () => {
        const isOff = lamp.src.includes('./yellow_lamp.png');

        if (isOff) {
            lamp.src = './img/yellow_lamp.png';
            button.textContent = 'Spegni';
        } else {
            lamp.src = './img/white_lamp.png';
            button.textContent = 'Accendi';
        }
    });