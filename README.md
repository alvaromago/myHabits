# Nombre del proyecto

myHabits

## Descripción

Sencilla aplicación web que te permite crear, listar y marcar/desmarcar hábitos en el tiempo.
Los hábitos se guardan usando localstorage y se pueden visualizar rachas de cumplimiento.

## Tecnologías

- HTML
- CSS
- JavaScript vanilla
- localStorage

## Funcionalidades

- Crear hábitos
- Listar hábitos
- Marcar/desmarcar "cumplido hoy"
- Persistir en localstorage
- Cálculo automático de rachas consecutivas

## Cómo funciona

Cada hábito guarda un historial de fechas en las que fue completado.  
La racha se calcula dinámicamente comprobando días consecutivos desde hoy hacia atrás.

## Aprendizajes

- Gestión de estado en aplicaciones frontend
- Manipulación dinámica del DOM
- Persistencia de datos en el navegador
- Cálculo de estado derivado (streaks)
- Diseño de estructuras de datos simples
