const senha = "B4D1sdg5*35$"

for (let tentativa = 1; tentativa <=3; tentativa ++) {  
let senha_user = prompt ("Digite sua senha")

if (senha_user === senha) {
    alert ("Sua senha está correta")
} else {alert("SENHA INCORRETA")} 
 
if ( tentativa === 3) { alert ("CONTA BLOQUEADA")}
}