let operacion = prompt ("¿Que operacion? (+ , - , * , / ):");
let num1 = parseFloat(prompt ("Introduce un número:"));
let num2 = parseFloat(prompt ("Introduce un segundo número:"));
let resultado;

function suma (num1,num2){
    return num1+num2 ;
}
function resta (num1,num2){
    return num1-num2 ;
}
function multiplicacion (num1,num2){
    return num1*num2 ;
}
function division (num1,num2){
    return num1/num2 ;
}
if (operacion === "+"){
    resultado = suma (num1,num2);
} 
    else if (operacion === "-"){
    resultado = resta (num1,num2);
} 
    else if (operacion === "*"){
    resultado = multiplicacion (num1,num2);
} 
    else{
        resultado = division (num1,num2);
            }
 console.log (resultado);