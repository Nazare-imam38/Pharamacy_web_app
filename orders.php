<?php header('Content-Type: text/html; charset=utf-8'); ?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css" integrity="sha512-z3gLpd7yknf1YoNbCzqRKc4qyor8gaKU1qmn+CShxbuBusANI9QpRohGBreCFkKxLhei6S9CQXFEbbKuqLg0DA==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="order.css">
    <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css" />
    <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css" />
    <script src="https://code.jquery.com/jquery-3.6.4.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/ScrollMagic/2.0.8/ScrollMagic.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/ScrollMagic/2.0.8/plugins/animation.gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.9.0/gsap.min.js"></script>
    <link rel="stylesheet" href="orders.css">
    <title>Your Orders</title>


</head>

<body>
    <div class="header">

        <div class="navbar">
            <img src="MAIN.png" class="logo" style="height: 100px;width: 150px;">
            <a href="CONTACT US.php"><button type="button"> Sign Up </button></a>
        </div>
        <ul>
            <li><a href="home.php">Home</a></li>
            <li><a href="PRODUCT.html">Products</a></li>
            <li><a href="SALES.html">Sales</a></li>
            <li><a href="MANUFACTURING.html">Manufacturing</a></li>
            <li><a href="CONTACT US.php">Contact Us</a></li>
        </ul>

    </div>
    <div id="orderList">
        <h1>Your Orders</h1>
        <button class="button2" id="orderBtn" type="button">Order</button>
        <ul id="ordersList"></ul>


        <?php
        include 'db.php';

        if ($_SERVER['REQUEST_METHOD'] === 'GET') {
            $sql = "SELECT title, price FROM orders";
            $result = $conn->query($sql);

            if ($result->num_rows > 0) {
                $orders = array();
                while ($row = $result->fetch_assoc()) {
                    $orders[] = $row;
                }
                echo json_encode($orders);
            } else {
                echo json_encode(array("message" => "No orders available."));
            }
        } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {

            $data = json_decode(file_get_contents("php://input"), true);


            if (isset($data['title']) && isset($data['price'])) {

                $title = mysqli_real_escape_string($conn, $data['title']);
                $price = mysqli_real_escape_string($conn, $data['price']);


                $sql = "INSERT INTO orders (title, price) VALUES (?, ?)";
                $stmt = $conn->prepare($sql);

                if ($stmt) {

                    $stmt->bind_param("ss", $title, $price);
                    $stmt->execute();

                    if ($stmt->affected_rows > 0) {
                    } else {
                        echo "Error placing order. Please try again.";
                    }


                    $stmt->close();
                } else {
                    echo "Error preparing statement: " . $conn->error;
                }
            } else {
                echo "Invalid data received";
            }
        } else {
            echo "Invalid request method";
        }

        $conn->close();
        ?>
    </div>

    <script>
        document.getElementById('orderBtn').addEventListener('click', function() {
            orderProduct();
        });

        function orderProduct() {


            var orderData = {
                title: title,
                price: price
            };

            var xhr = new XMLHttpRequest();
            xhr.open("POST", "orders.php", true);
            xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
            xhr.onreadystatechange = function() {
                if (xhr.readyState === XMLHttpRequest.DONE) {
                    if (xhr.status === 200) {
                        alert(xhr.responseText);
                        fetchOrders();
                    } else {
                        alert("Error: " + xhr.status);
                    }
                }
            };
            xhr.send(JSON.stringify(orderData));
        }

        function fetchOrders() {
            var xhr = new XMLHttpRequest();
            xhr.open("POST", "orders.php", true);
            xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    var orders = JSON.parse(xhr.responseText);
                    displayOrders(orders);
                } else {
                    alert("Error fetching orders: " + xhr.status);
                }
            }
        };
        xhr.send();

        function displayOrders(orders) {
            var orderListElement = document.getElementById("orderList");
            orderListElement.innerHTML = "";

            if (orders.length > 0) {
                var ul = document.createElement("ul");

                orders.forEach(function(order) {
                    var li = document.createElement("li");
                    li.textContent = `Title: ${order.title}, Price: ${order.price}`;
                    ul.appendChild(li);
                });

                orderListElement.appendChild(ul);
            } else {
                orderListElement.textContent = "No orders available.";
            }
        }

        fetchOrders();
    </script>
</body>
<footer class="footer">
    <section class="container">
        <div class="row">
            <div class="footer-col">
                <h4> company </h4>
                <ul>
                    <li><a href="#">About Us</a></li>
                    <li><a href="#"> Our Services</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Affiliate Program</a></li>
                </ul>
            </div>
            <br>
            <section class="footer-col">
                <h4> follow us </h4>
                <div class="social-links">
                    <ul>
                        <li><a href="#"><i class="fab fa-facebook"></i></a></li>
                        <li><a href="#"><i class="fab fa-instagram"></i></a></li>
                        <li><a href="#"><i class="fab fa-twitter"></i></a></li>
                        <li><a href="#"><i class="fab fa-pinterest"></i></a></li>
                    </ul>
                </div>
            </section>
    </section>
</footer>

</html>