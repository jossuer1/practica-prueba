import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 10,
  duration: "30s",
};

export default function () {
  const url = "https://practica-prueba-b767.onrender.com/api/nuevoUsuario";

  const payload = JSON.stringify({
    nombre: "Usuario Prueba",
    apellido: "Apellido Prueba",
    email: `usuario${__VU}${__ITER}@correo.com`,
    password: "12345678",
  });

  const params = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const res = http.post(url, payload, params);

  console.log("STATUS:", res.status);
  console.log("BODY:", res.body);

  check(res, {
    "Usuario creado": (r) => r.status === 201,
  });

  sleep(1);
}
