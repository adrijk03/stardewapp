class Controller {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }

  async start() {
    await Promise.all([
      this.model.loadNpcs(),
      this.model.loadItems(),
      this.model.loadGifts(),
      this.model.loadUniversals(),
    ]);

    const searchInput = document.getElementById("search-input");
    const lovedCheckbox = document.getElementById("loved-checkbox");
    const likedCheckbox = document.getElementById("liked-checkbox");

    // NPC array definition
    this.model.definedNpcs = this.model.npcs.map((npc) => ({
      name: npc.name,
      gifts: this.model.npcGifts(npc.name),
    }));

    // ITEM array definition

    document.querySelector(".btt-villagers").addEventListener("click", () => {
      this.view.printNpcs(this.model.definedNpcs);
      this.view.displayColumn(lovedCheckbox.checked, "loved");
      this.view.displayColumn(likedCheckbox.checked, "liked");
      this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
      if (!lovedCheckbox.checked && !likedCheckbox.checked) {
        this.view.displayNpcTables(false);
      }
      this.view.changeSearchBox(0);
    });

    document.querySelector(".btt-items").addEventListener("click", () => {
      document.querySelectorAll(".npc-table").forEach((table) => {
        document.querySelector("#npc-info").removeChild(table);
      });
      this.view.changeSearchBox(1);
      // Pruebas
      const article = document.querySelector("#item-info");
      const ul = document.createElement("ul");
      article.appendChild(ul);
      this.model.items.forEach((item) => {
        const li = document.createElement("li");
        ul.appendChild(li);
        li.textContent = `Name: ${item.name} | Img: ${item.img}`;
      });
    });

    searchInput.addEventListener("input", () => {
      if (searchInput.name == "villagers") {
        let filteredNpcs = this.model.filterNpcs();
        this.view.printNpcs(filteredNpcs);
        if (!likedCheckbox.checked && !lovedCheckbox.checked) {
          this.view.displayNpcTables(false);
        }
        if (!likedCheckbox.checked) {
          this.view.displayColumn(false, "liked");
        }
        if (!lovedCheckbox.checked) {
          this.view.displayColumn(false, "loved");
        }
        this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
      }
    });

    lovedCheckbox.addEventListener("change", () => {
      if (!likedCheckbox.checked) {
        this.view.displayNpcTables(false);
      } else if (likedCheckbox.checked) {
        this.view.displayNpcTables(true);
      }
      if (!lovedCheckbox.checked) {
        this.view.displayColumn(false, "loved");
      } else if (lovedCheckbox.checked) {
        this.view.displayColumn(true, "loved");
        this.view.displayNpcTables(true);
      }
      this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
    });

    likedCheckbox.addEventListener("change", () => {
      if (!lovedCheckbox.checked) {
        this.view.displayNpcTables(false);
      } else if (lovedCheckbox.checked) {
        this.view.displayNpcTables(true);
      }
      if (!likedCheckbox.checked) {
        this.view.displayColumn(false, "liked");
      } else if (likedCheckbox.checked) {
        this.view.displayColumn(true, "liked");
        this.view.displayNpcTables(true);
      }
      this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
    });
  }
}
const model = new Model();
const view = new View();
const controller = new Controller(model, view);

controller.start();
