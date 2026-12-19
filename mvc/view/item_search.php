<!doctype html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Stardew Valley Gift Helper</title>
    <link rel="stylesheet" href="../../style.css">
</head>

<body>
    <?php
    include "../../includes/header.html";
    ?>
    <menu>
        <button type="button" class="btt-items"><img src="../../img/Wine.png"></button>
        <button type="button" class="btt-villagers"><img src="../../img/Abigail_Icon.png"></button>
        <div class="search-box">
            <img src="../../img/Magnifying_Glass.png">
            <!-- Form example -->
            <form action="">
                <input type="text" placeholder="Insert item name" name="item">
            </form>
            <?php
            // Form include
            ?>
        </div>
    </menu>
    <?php
    include "../../includes/footer.html";
    ?>
</body>

</html>