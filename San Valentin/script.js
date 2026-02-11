function respuestaSi() {
    // Redirigir a la página de agradecimiento
    window.location.href = 'gracias.html'
} 

function respuestaNo() {
    const messages = [
        "¿Estás segura? 🥺",
        "pienselo biennnn 💔",
        "Dale otra oportunidad al botón SI 🙏",
        "El botón NO no sirve, usa el SI jajaj 😊",
        "Vamos, di que sí 💝"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
}