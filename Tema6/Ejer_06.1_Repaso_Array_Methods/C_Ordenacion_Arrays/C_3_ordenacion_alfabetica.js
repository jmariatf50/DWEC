const alumnos = ["Íñigo", "Álvaro", "Berenice", "Ángela", "Niño", "Ñandú"];

//========== Ejercicio ========== 

const listadoOficial = [...alumnos].sort((a,b) => a.localeCompare(b, "es"))

console.log(listadoOficial)