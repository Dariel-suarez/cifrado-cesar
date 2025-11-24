const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let abecedario = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

rl.question('Ingrese una palabra: ', function(palabraUsuario) {
    rl.question('Ingrese una clave numérica (ej: 123): ', function(clave) {

        palabraUsuario = palabraUsuario.toLowerCase();
        let resultado = '';
        let posicionClave = 0;

        for (let i = 0; i < palabraUsuario.length; i++) {
            let letra = palabraUsuario[i];

            if (abecedario.includes(letra)) {
                // Obtener desplazamiento según la clave actual
                let desplazamiento = parseInt(clave[posicionClave]);
                let posicion = abecedario.indexOf(letra);
                let nuevaPosicion = (posicion + desplazamiento) % 26;
                let letraCifrada = abecedario[nuevaPosicion];

                resultado += letraCifrada;

                // Avanzar al siguiente número de la clave
                posicionClave++;
                if (posicionClave >= clave.length) {
                    posicionClave = 0; // Reiniciar si se termina la clave
                }
            } else {
                resultado += letra; // Mantiene espacios o símbolos
            }
        }

        console.log('Texto cifrado: ' + resultado);
        rl.close();
    });
});
