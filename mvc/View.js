class View {
  changeSearchBox(option) {
    // Crear funcion
    const input = document.querySelector("#search-input");
    if (option == 0) {
      input.name = "villagers";
      input.placeholder = "Insert villager name";
    } else if (option == 1) {
      input.name = "items";
      input.placeholder = "Insert item name";
    }
  }

  printNpcs(npcData) {
    const article = document.querySelector("#npc-info");
    article.innerHTML = "";
    article.classList.remove("hidden");

    const createColgroup = () => {
      const colgroup = document.createElement("colgroup");
      ["col-npc", "col-loved", "col-liked"].forEach((cls) => {
        const col = document.createElement("col");
        col.classList.add(cls);
        colgroup.appendChild(col);
      });
      return colgroup;
    };

    // Tabla de cabecera
    const headerTable = document.createElement("table");
    headerTable.classList.add("npc-table", "npc-header");
    headerTable.appendChild(createColgroup());
    const headerTr = document.createElement("tr");
    ["Villager", "Loved Items", "Liked Items"].forEach((text) => {
      const th = document.createElement("th");
      th.textContent = text;
      headerTr.appendChild(th);
    });
    headerTable.appendChild(headerTr);
    article.appendChild(headerTable);

    // Una tabla por NPC
    npcData.forEach((npc) => {
      const table = document.createElement("table");
      table.classList.add("npc-table");
      table.appendChild(createColgroup());
      article.appendChild(table);

      const tr = document.createElement("tr");
      table.appendChild(tr);

      // Celda 1: imagen y nombre
      const tdNpc = document.createElement("td");
      const divNpcId = document.createElement("div");
      divNpcId.classList.add("npc-id");
      const img = document.createElement("img");
      img.src = `img/npcs/${npc.npcName}.png`;
      img.classList.add("npc-img");
      const spanName = document.createElement("span");
      spanName.classList.add("npc-name");
      spanName.textContent = npc.npcName;
      divNpcId.appendChild(img);
      divNpcId.appendChild(spanName);
      tdNpc.appendChild(divNpcId);
      tr.appendChild(tdNpc);

      // Celdas 2 y 3: regalos
      const tdLoved = document.createElement("td");
      const tdLiked = document.createElement("td");
      const giftDivLoved = document.createElement("div");
      const giftDivLiked = document.createElement("div");
      giftDivLoved.classList.add("gift-td");
      giftDivLiked.classList.add("gift-td");
      tdLoved.appendChild(giftDivLoved);
      tdLiked.appendChild(giftDivLiked);
      tr.appendChild(tdLoved);
      tr.appendChild(tdLiked);

      npc.gifts.forEach((gift) => {
        const divItem = document.createElement("div");
        divItem.classList.add("npc-item");

        const imgItem = document.createElement("img");
        imgItem.src = "img/items/Wine.png";

        const spanItem = document.createElement("span");
        spanItem.textContent = gift.name;
        spanItem.title = gift.name;

        divItem.appendChild(imgItem);
        divItem.appendChild(spanItem);

        if (gift.level == "loved") {
          giftDivLoved.appendChild(divItem);
        } else if (gift.level == "liked") {
          giftDivLiked.appendChild(divItem);
        }
      });
    });
  }
}
