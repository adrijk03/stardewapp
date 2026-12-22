<!doctype html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Stardew Valley Gift Helper</title>
    <link rel="stylesheet" href="style.css">
    <script src="mvc/model/Model.js" defer></script>
    <script src="mvc/View.js" defer></script>
    <script src="mvc/Controller.js" defer></script>
</head>

<body>
    <?php
    include "includes/header.html";
    ?>
    <menu>
        <button type="button" class="btt-items"><img src="img/Wine.png"></button>
        <button type="button" class="btt-villagers"><img src="img/Abigail_Icon.png"></button>
        <div class="check-box">
            <span>Toggle items:</span>
            <input class="check" type="checkbox" name="loved" id="loved-checkbox" checked>
            <label for="loved">Loved</label>
            <input class="check" type="checkbox" name="liked" id="liked-checkbox" checked>
            <label for="liked">Liked</label>
        </div>
        <div class="search-box">
            <img src="img/Magnifying_Glass.png">
            <form action="">
                <input id="search-input" type="text" placeholder="Insert item name" name="items">
            </form>
        </div>
    </menu>
    <section class="main-info">
        <article id="npc-info" class="hidden">
            <table class="npc-table">
            </table>
        </article>
    </section>
</body>

</html>