// Función serverless de Netlify: consulta el tiempo de Las Palmas de Gran Canaria
// y lo devuelve en formato JSON.
// "export default" significa: "esta es la función que Netlify debe ejecutar".
// "async" nos deja usar "await" para esperar respuestas de Internet.
export default async (req, context) => {
  try {
    // Dirección de la API de Open-Meteo, con las coordenadas de Las Palmas,
    // los datos que queremos (temperatura, humedad y viento) y nuestra zona horaria.
    const url = "https://api.open-meteo.com/v1/forecast"
      + "?latitude=28.1235&longitude=-15.4363"
      + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m"
      + "&timezone=Atlantic%2FCanary";

    // Llamamos a la API y esperamos su respuesta.
    const respuesta = await fetch(url);

    // Si la API contesta con un error, saltamos al bloque "catch" de abajo.
    if (!respuesta.ok) {
      throw new Error("Error al consultar Open-Meteo");
    }

    // Convertimos la respuesta en un objeto de JavaScript que podemos leer.
    const datos = await respuesta.json();

    // Devolvemos solo lo que nos interesa, en formato JSON.
    return Response.json({
      ciudad: "Las Palmas de Gran Canaria",
      temperatura: datos.current.temperature_2m,      // grados centígrados
      humedad: datos.current.relative_humidity_2m,    // porcentaje
      viento: datos.current.wind_speed_10m,           // km/h
      fecha: datos.current.time                       // hora de los datos
    });

  } catch (error) {
    // Si algo falla, lo apuntamos en el registro de Netlify...
    console.error(error);

    // ...y devolvemos un mensaje de error con el código 502 ("error al hablar con otro servidor").
    return Response.json(
      { error: "No se pudo consultar el tiempo" },
      { status: 502 }
    );
  }
};