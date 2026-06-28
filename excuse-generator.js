#!/usr/bin/env node

"use strict";

function generarExcusa() {
  const who = ["El perro", "Mi vecino", "El tráfico", "La impresora", "El Wi-Fi"];
  const action = ["se comió", "perdió", "bloqueó", "rompió", "desconectó"];
  const what = ["mi tarea", "el informe", "las llaves", "el correo", "el proyecto"];
  const when = ["hoy", "ayer", "esta mañana", "anoche", "la semana pasada"];

  const sujeto = who[Math.floor(Math.random() * who.length)];
  const accion = action[Math.floor(Math.random() * action.length)];
  const objeto = what[Math.floor(Math.random() * what.length)];
  const momento = when[Math.floor(Math.random() * when.length)];

  const excuse = `${sujeto} ${accion} ${objeto} ${momento}.`;
  return excuse;
}

console.log(generarExcusa());