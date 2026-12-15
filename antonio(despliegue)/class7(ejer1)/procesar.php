<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
echo "Has enviado un POST con usuario: " . $_POST['usuario'];
} else {
echo "Método no permitido. Código 405.";
header("HTTP/1.1 405 Method Not Allowed");
}
?>