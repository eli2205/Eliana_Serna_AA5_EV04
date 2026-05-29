const http = require('http');

const server = http.createServer((req, res) => {
  // Configurar cabeceras para permitir JSON
  res.setHeader('Content-Type', 'application/json');

  // 1. RUTA DE INICIO DE SESIÓN (LOGIN)
  if (req.url === '/api/login' && req.method === 'POST') {
    let cuerpo = '';

    // Leer los datos que llegan en la petición
    req.on('data', chunk => {
      cuerpo += chunk.toString();
    });

    req.on('end', () => {
      try {
        const datos = JSON.parse(cuerpo);

        // Validación de credenciales quemadas (Hardcoded) en español
        if (datos.usuario === 'admin' && datos.contrasena === '1234') {
          res.writeHead(200);
          res.end(JSON.stringify({
            success: true,
            mensaje: "Autenticación satisfactoria"
          }));
        } else {
          res.writeHead(401);
          res.end(JSON.stringify({
            success: false,
            mensaje: "Error en la autenticación"
          }));
        }
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ success: false, mensaje: "JSON inválido" }));
      }
    });

  // 2. RUTA DEL INVENTARIO (PRODUCTOS) - ¡NUEVA!
  } else if (req.url === '/api/productos' && req.method === 'GET') {
    res.writeHead(200);
    
    // Lista de productos simulada para tu Gestor de Inventarios
    const listaProductos = [
      { id: 1, nombre: "Blusa Encaje Gripiur", stock: 24, precio: 45000 },
      { id: 2, nombre: "Blusa Satín Clásica", stock: 15, precio: 38000 },
      { id: 3, nombre: "Camisa Lino Premium", stock: 10, precio: 52000 }
    ];

    res.end(JSON.stringify({
      success: true,
      mensaje: "Inventario cargado correctamente",
      productos: listaProductos
    }));

  // 3. RUTA NO ENCONTRADA (ERROR 404)
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ mensaje: "Ruta no encontrada" }));
  }
});

// Arrancar el servidor en el puerto 3000
server.listen(3000, () => {
  console.log("Servicio Web del Gestor de Inventario ejecutándose en http://localhost:3000");
});