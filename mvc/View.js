class View {
  changeSearchBox(type) {
    // Crear funcion
    const input = document.querySelector("#search-input");
    if (type == "npc") {
      input.name = "villagers";
      input.placeholder = "Insert villager name";
    } else if (type == "item") {
      input.name = "items";
      input.placeholder = "Insert item name";
    }
  }

  printNpcs(definedNpcs) {
    const article = document.querySelector("#npc-info");
    article.innerHTML = "";
    article.classList.remove("hidden");

    const createColgroup = () => {
      const colgroup = document.createElement("colgroup");
      ["col-id", "col-loved", "col-liked"].forEach((cls) => {
        const col = document.createElement("col");
        col.classList.add(cls);
        colgroup.appendChild(col);
      });
      return colgroup;
    };

    const headerTable = document.createElement("table");
    headerTable.classList.add("npc-table", "npc-header");
    headerTable.appendChild(createColgroup());
    const headerTr = document.createElement("tr");
    const th1 = document.createElement("th");
    const th2 = document.createElement("th");
    const th3 = document.createElement("th");
    th1.textContent = "Villager";
    th2.textContent = "Loved Items";
    th3.textContent = "Liked Items";
    headerTr.appendChild(th1);
    headerTr.appendChild(th2);
    headerTr.appendChild(th3);
    th2.classList.add("th-loved");
    th3.classList.add("th-liked");
    headerTable.appendChild(headerTr);
    article.appendChild(headerTable);

    definedNpcs.forEach((npc) => {
      const table = document.createElement("table");
      table.classList.add("npc-table");
      table.appendChild(createColgroup());
      article.appendChild(table);

      const tr = document.createElement("tr");
      table.appendChild(tr);

      const tdItem = document.createElement("td");
      const divItemId = document.createElement("div");
      divItemId.classList.add("npc-id");
      const img = document.createElement("img");
      img.src = `img/npcs/${npc.name}.png`;
      img.classList.add("npc-img");
      const spanName = document.createElement("span");
      spanName.classList.add("npc-name");
      spanName.textContent = npc.name;
      divItemId.appendChild(img);
      divItemId.appendChild(spanName);
      tdItem.appendChild(divItemId);
      tr.appendChild(tdItem);

      const tdLoved = document.createElement("td");
      const tdLiked = document.createElement("td");
      const giftDivLoved = document.createElement("div");
      const giftDivLiked = document.createElement("div");
      tdLoved.classList.add("td-loved");
      tdLiked.classList.add("td-liked");
      giftDivLoved.classList.add("gift-td-loved");
      giftDivLiked.classList.add("gift-td-liked");
      tdLoved.appendChild(giftDivLoved);
      tdLiked.appendChild(giftDivLiked);
      tr.appendChild(tdLoved);
      tr.appendChild(tdLiked);

      npc.gifts.forEach((gift) => {
        const divItem = document.createElement("div");
        divItem.classList.add("npc-item");

        const imgItem = document.createElement("img");
        imgItem.src = `img/items/${gift.img}`;

        const spanItem = document.createElement("span");
        spanItem.textContent = gift.name;
        spanItem.title = gift.name;

        divItem.appendChild(imgItem);
        divItem.appendChild(spanItem);

        if (gift.level == "loved") {
          giftDivLoved.appendChild(divItem);
          divItem.classList.add("bigger-loved");
        } else if (gift.level == "liked") {
          giftDivLiked.appendChild(divItem);
        }
      });
    });
  }

  printItems(definedItems) {
    const article = document.querySelector("#item-info");
    article.innerHTML = "";
    article.classList.remove("hidden");

    const createColgroup = () => {
      const colgroup = document.createElement("colgroup");
      ["col-id", "col-loved", "col-liked"].forEach((cls) => {
        const col = document.createElement("col");
        col.classList.add(cls);
        colgroup.appendChild(col);
      });
      return colgroup;
    };

    const headerTable = document.createElement("table");
    headerTable.classList.add("item-table", "item-header");
    headerTable.appendChild(createColgroup());
    const headerTr = document.createElement("tr");
    const th1 = document.createElement("th");
    const th2 = document.createElement("th");
    const th3 = document.createElement("th");
    th1.textContent = "Item";
    th2.textContent = "Loved By";
    th3.textContent = "Liked By";
    headerTr.appendChild(th1);
    headerTr.appendChild(th2);
    headerTr.appendChild(th3);
    th2.classList.add("th-loved");
    th3.classList.add("th-liked");
    headerTable.appendChild(headerTr);
    article.appendChild(headerTable);

    definedItems.forEach((item) => {
      const table = document.createElement("table");
      table.classList.add("item-table");
      const colgroup = createColgroup();
      table.appendChild(colgroup);
      article.appendChild(table);

      const tr = document.createElement("tr");
      table.appendChild(tr);

      const tdItem = document.createElement("td");
      const divItemId = document.createElement("div");
      divItemId.classList.add("item-id");
      const img = document.createElement("img");
      img.src = `img/items/${item.img}`;
      img.classList.add("item-img");
      const spanName = document.createElement("span");
      spanName.classList.add("item-name");
      spanName.textContent = item.name;
      divItemId.appendChild(img);
      divItemId.appendChild(spanName);
      tdItem.appendChild(divItemId);
      tr.appendChild(tdItem);

      const tdLoved = document.createElement("td");
      const tdLiked = document.createElement("td");
      const giftDivLoved = document.createElement("div");
      const giftDivLiked = document.createElement("div");
      tdLoved.classList.add("td-loved");
      tdLiked.classList.add("td-liked");
      giftDivLoved.classList.add("gift-td");
      giftDivLiked.classList.add("gift-td");
      tdLoved.appendChild(giftDivLoved);
      tdLiked.appendChild(giftDivLiked);
      tr.appendChild(tdLoved);
      tr.appendChild(tdLiked);

      if (item.liked.length != 0) {
        item.liked.forEach((npc) => {
          const divNpc = document.createElement("div");
          divNpc.classList.add("npc-item-liked");
          const imgNpc = document.createElement("img");
          imgNpc.src = `img/npcs/${npc}.png`;
          const spanNpc = document.createElement("span");
          spanNpc.textContent = npc;
          spanNpc.title = npc;
          divNpc.appendChild(imgNpc);
          divNpc.appendChild(spanNpc);
          giftDivLiked.appendChild(divNpc);
        });
      } else {
        table.classList.add("empty-liked");
        // const emptyText = document.createElement("span");
        // giftDivLiked.appendChild(emptyText);
        // emptyText.textContent = "None";
      }
      if (item.loved.length != 0) {
        item.loved.forEach((npc) => {
          const divNpc = document.createElement("div");
          divNpc.classList.add("npc-item-loved");
          const imgNpc = document.createElement("img");
          imgNpc.src = `img/npcs/${npc}.png`;
          const spanNpc = document.createElement("span");
          spanNpc.textContent = npc;
          spanNpc.title = npc;
          divNpc.appendChild(imgNpc);
          divNpc.appendChild(spanNpc);
          giftDivLoved.appendChild(divNpc);
        });
      } else {
        table.classList.add("empty-loved");
        // const emptyText = document.createElement("span");
        // giftDivLoved.appendChild(emptyText);
        // emptyText.textContent = "None";
      }
    });
  }

  displayColumn(display, type) {
    let tdLoved = document.querySelectorAll(".td-loved");
    let thLoved = document.querySelectorAll(".th-loved");
    let tdLiked = document.querySelectorAll(".td-liked");
    let thLiked = document.querySelectorAll(".th-liked");
    let arrayTd = type == "loved" ? [...tdLoved] : [...tdLiked];
    let arrayTh = type == "loved" ? [...thLoved] : [...thLiked];
    arrayTd.forEach((td) => {
      td.style.display = display ? "" : "none";
    });
    arrayTh.forEach((th) => {
      th.style.display = display ? "" : "none";
    });
  }

  hideColumn(hide) {
    let colLiked = document.querySelectorAll(".col-liked");
    [...colLiked].forEach((col) => {
      col.style.width = !hide ? "70%" : "0%";
    });
    let colLoved = document.querySelectorAll(".col-loved");
    [...colLoved].forEach((col) => {
      col.style.width = !hide ? "30%" : "100%";
    });

    if (!hide) {
      document.querySelectorAll(".empty-loved").forEach((table) => {
        table.querySelector(".col-liked").style.width = "97%";
        table.querySelector(".col-loved").style.width = "3%";
      });

      document.querySelectorAll(".empty-liked").forEach((table) => {
        table.querySelector(".col-liked").style.width = "3%";
        table.querySelector(".col-loved").style.width = "97%";
      });
    }
  }

  displayEmptyTable(mode) {
    document.querySelectorAll(".item-table").forEach((table) => {
      table.style.display = table.classList.contains(`empty-${mode}`)
        ? "none"
        : "";
    });
  }

  styleSelectedButton(buttons, affected) {
    buttons.forEach((button) => {
      button.classList.remove("selected-btt");
      if (button.value == affected) {
        button.classList.add("selected-btt");
      }
    });
  }
}
