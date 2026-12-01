<?php
header("Content-Type: application/json; charset=UTF-8");

$name = trim($_POST["name"] ?? "");

if ($name === "") {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Nama wajib diisi."
    ]);

    exit;
}

echo json_encode([
    "success" => true,
    "message" => "Halo, " . $name . "! Response ini berasal dari PHP."
]);
?>
