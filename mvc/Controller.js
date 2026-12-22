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

    // esta es la lista que se va a filtrar
    this.model.definedNpcs = this.model.npcs.map((npc) => ({
      npcName: npc.name,
      gifts: this.model.npcGifts(npc.name),
    }));

    document.querySelector(".btt-villagers").addEventListener("click", () => {
      this.view.printNpcs(this.model.definedNpcs);
      lovedCheckbox.checked = true;
      likedCheckbox.checked = true;
      this.view.changeSearchBox(0);
    });

    document.querySelector(".btt-items").addEventListener("click", () => {
      this.view.changeSearchBox(1);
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
