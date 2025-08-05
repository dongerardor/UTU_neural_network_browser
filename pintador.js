
const network = new brain.NeuralNetwork();

network.train([
    //fondo negro (entradas en 0) = texto blanco (1)
    {input: {rojo: 0, verde: 0, azul: 0}, output: { color: 1}},
    //fondo blanco (entradas en 1) = texto negro (0)
    {input: {rojo: 1, verde: 1, azul: 1}, output: { color: 0}},
    {input: {rojo: 0.5, verde: .3, azul: .5}, output: { color: 1}},
]);


function actualizar(picker) {
    document.querySelector("#background-panel").style.background = picker.toBackground();

    const rojo = picker.channels.r;
    const verde = picker.channels.g;
    const azul = picker.channels.b;

    //necesitamos llevar los valores de los colores (0 a 255) a un valor entre 0 y 1
    const entrada = {
        rojo: rojo/255,
        verde: verde/255,
        azul: azul/255
    }

    const resultado = network.run(entrada);
    const resultadoColor = resultado.color > .5 ? "white" : "black";
    
    document.querySelector("#titulo").style.color = resultadoColor;

}