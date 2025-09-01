<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="home.css">
</head>

<body>
    <script>
        $(document).ready(function() {
            $("#show-video-button").click(function() {
                $("#video-container").slideDown();
            });
        });
    </script>

    <div class="hero">
        <div class="navbar">

            <img src="MAIN.png" class="logo" style="height: 100px;width: 150px;">
            <a href="CONTACT US.php"><button type="button"> Sign Up </button></a>
        </div>
        <ul class="navbar">
            <li><a href="home.php"> HOME </a></li>
            <li><a href="PRODUCT.html"> PRODUCTS </a></li>
            <li><a href="SALES.html"> SALES </a></li>
            <li><a href="MANUFACTURING.html"> MANUFACTURING </a></li>
            <li><a href="CONTACT US.php"> CONTACT US </a></li>
        </ul>
        <div class="content">
            <small> Welcome to our </small>
            <h1> HIGHNOON'S ONLINE </h1>

            <div id="video-container">

            </div>
        </div>

        <div class="side-bar">
            <img src="menu.png" class="menu">

            <div class="social-links">
                <img src="fb.png">
                <img src="ig.png">
                <img src="tw.png">
            </div>

            <div class="useful-links">
                <img src="share.png">
                <img src="info.png">
            </div>
        </div>
        <div class="bubbles">
            <img src="bubble.png">
            <img src="bubble.png">
            <img src="bubble.png">
            <img src="bubble.png">
            <img src="bubble.png">
            <img src="bubble.png">
            <img src="bubble.png">
        </div>
    </div>
</body>

</html>