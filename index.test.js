const CalculaTipo = require("./index.js");

// Comprobamos los seis resultados posibles.

test("Vendedor de tipo 5", () => {
    expect(CalculaTipo(600, 0)).toBe(5);
});

test("Vendedor de tipo 4", () => {
    expect(CalculaTipo(600, 100)).toBe(4);
});

test("Vendedor de tipo 3", () => {
    expect(CalculaTipo(400, 100)).toBe(3);
});

test("Vendedor de tipo 2", () => {
    expect(CalculaTipo(400, 300)).toBe(2);
});

test("Vendedor de tipo 1", () => {
    expect(CalculaTipo(600, 400)).toBe(1);
});

test("Vendedor de tipo 0", () => {
    expect(CalculaTipo(600, 600)).toBe(0);
});
// CORRECT: Range. Comprobamos los valores límite
// de las ventas y del porcentaje de ventas efectivas.

test("Ventas justo por debajo de 500", () => {
    expect(CalculaTipo(499, 0)).toBe(3);
});

test("Ventas iguales a 500", () => {
    expect(CalculaTipo(500, 0)).toBe(5);
});

test("Factor igual al 50%", () => {
    expect(CalculaTipo(600, 300)).toBe(1);
});

test("Factor superior al 50%", () => {
    expect(CalculaTipo(600, 240)).toBe(4);
});