'use strict'; let newScript = "I am script in a strict mode"
const pi ='3.14159';
let radius = "7.5";
let circumference;
circumference = 2*pi*radius;
let area;
area =pi*radius**2;
String(radius,circumference,area);
let message = 'радиус = ' + radius +'\n'  + 'длина круга = ' + circumference +'\n'  + 'площадь круга = ' + area;
console.log(message);
alert(message);