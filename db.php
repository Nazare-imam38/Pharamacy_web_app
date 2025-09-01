<?php
$conn = new mysqli("localhost", "root", "", "highnoons");
if (!function_exists('getDBConnection')) {
    function getDBConnection()
    {
        $conn = new mysqli("localhost", "root", "", "highnoons");


        if ($conn->connect_error) {
            die("Connection failed: " . $conn->connect_error);
        }

        return $conn;
    }
}

if (!function_exists('executePreparedQuery')) {
    function executePreparedQuery($conn, $query, $types, ...$params)
    {
        $stmt = $conn->prepare($query);

        if (!$stmt) {
            die("Error: " . $conn->error);
        }

        if (!empty($params)) {
            $stmt->bind_param($types, ...$params);
        }

        $stmt->execute();

        return $stmt->get_result();
    }
}
