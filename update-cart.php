<?php
// update-cart.php

// Assuming you have a database connection
include('db.php');
session_start();
$data = json_decode(file_get_contents("php://input"), true);
var_dump($data);
error_log(json_encode($_POST));

// Get the data sent from the client
$data = json_decode(file_get_contents("php://input"));

// Check if data is not empty
if (!empty($data->name) && !empty($data->price)) {
    $name = mysqli_real_escape_string($con, $data->name);
    $price = mysqli_real_escape_string($con, $data->price);

    // Perform the database update (insert into cart table, for example)
    $insertQuery = "INSERT INTO cart (name, price) VALUES ('$name', '$price')";

    if (mysqli_query($con, $insertQuery)) {
        // Send a success response to the client
        echo json_encode(['message' => 'Data successfully updated in the database.']);
    } else {
        // Send an error response to the client
        echo json_encode(['error' => 'Error updating data in the database.']);
    }
} else {
    // Send an error response to the client if data is empty
    echo json_encode(['error' => 'Invalid data sent to the server.']);
}
echo json_encode(['message' => 'Item added to cart successfully']);
