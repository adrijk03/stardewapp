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
        <button type="button" class="btt-info" value="item"><img src="img\items\Ancient_Fruit.png"></button>
        <button type="button" class="btt-info" value="npc"><img src="img/Abigail_Icon.png"></button>
        <div class="view-box">
            <span>View:</span>
            <button type="button" class="btt-view" value="liked">Liked</button>
            <button type="button" class="btt-view" value="loved">Loved</button>
            <button type="button" class="btt-view selected-btt" value="both">Both</button>
        </div>
        <div class="search-box">
            <img src="img/Magnifying_Glass.png">
            <form action="">
                <input id="search-input" type="text" placeholder="Insert item name" name="items">
            </form>
        </div>
    </menu>
    <section class="main-info">
        <article id="item-info" class="hidden">
        </article>
        <article id="npc-info" class="hidden">
        </article>
    </section>
    <?php
    include "includes/footer.html";
    ?>
</body>

</html>