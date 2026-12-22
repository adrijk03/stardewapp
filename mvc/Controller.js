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
    this.model.definedItems = this.model.items.map((item) => ({
      name: item.name,
      img: item.img,
      loved: this.model.itemReactions(item.name, "loved"),
      liked: this.model.itemReactions(item.name, "liked"),
    }));

    document.querySelector(".btt-villagers").addEventListener("click", () => {
      document.querySelectorAll(".item-table").forEach((table) => {
        document.querySelector("#item-info").removeChild(table);
      });
      searchInput.value = "";
      this.view.printNpcs(this.model.definedNpcs);
      this.view.displayColumn(lovedCheckbox.checked, "loved");
      this.view.displayColumn(likedCheckbox.checked, "liked");
      this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
      if (!lovedCheckbox.checked && !likedCheckbox.checked) {
        this.view.displayTables(false, "npc");
      }
      this.view.changeSearchBox(0);
    });

    document.querySelector(".btt-items").addEventListener("click", () => {
      document.querySelectorAll(".npc-table").forEach((table) => {
        document.querySelector("#npc-info").removeChild(table);
      });
      searchInput.value = "";
      this.view.printItems(this.model.definedItems);
      this.view.displayColumn(lovedCheckbox.checked, "loved");
      this.view.displayColumn(likedCheckbox.checked, "liked");
      this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
      if (!lovedCheckbox.checked && !likedCheckbox.checked) {
        this.view.displayTables(false, "item");
      } else if (!lovedCheckbox.checked) {
        this.view.displayEmptyTable("liked");
      } else if (!likedCheckbox.checked) {
        this.view.displayEmptyTable("loved");
      }
      this.view.changeSearchBox(1);
    });

    searchInput.addEventListener("input", () => {
      if (searchInput.name == "villagers") {
        let filteredNpcs = this.model.filterSearchBox("npc");
        this.view.printNpcs(filteredNpcs);
        if (!likedCheckbox.checked && !lovedCheckbox.checked) {
          this.view.displayTables(false, "npc");
        }
        if (!likedCheckbox.checked) {
          this.view.displayColumn(false, "liked");
        }
        if (!lovedCheckbox.checked) {
          this.view.displayColumn(false, "loved");
        }
        this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
      } else if ((searchInput.name = "items")) {
        let filteredItems = this.model.filterSearchBox("item");
        this.view.printItems(filteredItems);
        if (!likedCheckbox.checked && !lovedCheckbox.checked) {
          this.view.displayTables(false, "item");
        }
        if (!likedCheckbox.checked) {
          this.view.displayColumn(false, "liked");
          this.view.displayEmptyTable("loved");
        }
        if (!lovedCheckbox.checked) {
          this.view.displayColumn(false, "loved");
          this.view.displayEmptyTable("liked");
        }
        this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
      }
    });

    lovedCheckbox.addEventListener("change", () => {
      if (!likedCheckbox.checked) {
        this.view.displayTables(false, "item");
        this.view.displayTables(false, "npc");
      } else if (likedCheckbox.checked) {
        this.view.displayTables(true, "npc");
        this.view.displayTables(true, "item");
      }
      if (!lovedCheckbox.checked) {
        this.view.displayColumn(false, "loved");
        this.view.displayEmptyTable("liked");
      } else if (lovedCheckbox.checked) {
        this.view.displayColumn(true, "loved");
        this.view.displayTables(true, "npc");
        this.view.displayTables(true, "item");
      }
      this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
    });

    likedCheckbox.addEventListener("change", () => {
      if (!lovedCheckbox.checked) {
        this.view.displayTables(false, "item");
        this.view.displayTables(false, "npc");
      } else if (lovedCheckbox.checked) {
        this.view.displayTables(true, "item");
        this.view.displayTables(true, "npc");
      }
      if (!likedCheckbox.checked) {
        this.view.displayColumn(false, "liked");
        this.view.displayEmptyTable("loved");
      } else if (likedCheckbox.checked) {
        this.view.displayColumn(true, "liked");
        this.view.displayTables(true, "item");
        this.view.displayTables(true, "npc");
      }
      this.view.changeColWidth(lovedCheckbox.checked, likedCheckbox.checked);
    });
  }
}
const model = new Model();
const view = new View();
const controller = new Controller(model, view);

controller.start();
