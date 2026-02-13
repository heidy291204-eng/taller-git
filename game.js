let SecretNum = Math.floor(Math.random() * 20) + 1;//linea para crear el numero al azar con su debido comando 

function VerifyNum() { // funcion para mandar mensajes y evaluar el  numero del usuairo y responde a el 

    let num = document.getElementById("PlayerNumber").value; // variable numero 
    let message = document.getElementById("message");// varianle del mensaje 

    num = Number(num);

    if (num == SecretNum) {//condicional para reponder a la respuesta del usuario 
        message.innerHTML = "Got it!";
    }
    else {
        let diff = SecretNum - num;

        if (diff < 0) {
            diff = diff * -1; 
        }

        if (diff <= 3) {
            message.innerHTML = "Hot";
        } else {
            message.innerHTML = "Ice";
        }
    }
}
