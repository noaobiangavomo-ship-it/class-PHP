<?php
header("Content-Type: application/json; charset=UTF-8");
echo json_encode(["mensaje" => "¡Hola desde tu API REST con PHP!"]);
?>

<?php
header("Content-Type: application/json; charset=UTF-8");
if ($_SERVER["REQUEST_METHOD"] == "POST") {
$data = json_decode(file_get_contents("php://input"), true);
echo json_encode(["mensaje" => "Recibido", "datos" => $data]);
} else {
echo json_encode(["mensaje" => "Método GET activo"]);
}
?>

<?php
header("Content-Type: application/json; charset=UTF-8");
// Simula una base de datos temporal en un array
$datos = ["mensaje" => "Hola desde la API REST"];
switch ($_SERVER["REQUEST_METHOD"]) {
case "GET":
echo json_encode($datos);
break;
case "POST":
$input = json_decode(file_get_contents("php://input"), true);
echo json_encode(["accion" => "POST recibida", "datos" => $input]);
break;
case "PUT":
$input = json_decode(file_get_contents("php://input"), true);
echo json_encode(["accion" => "PUT recibida", "datos" => $input]);
break;
case "DELETE":
echo json_encode(["accion" => "DELETE recibida", "mensaje" => "Recurso eliminado
(simulado)"]);
break;
default:
http_response_code(405);
echo json_encode(["error" => "Método no permitido"]);
}
?>