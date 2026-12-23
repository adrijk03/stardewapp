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
    const viewButtons = document.querySelectorAll(".btt-view");
    const infoButtons = document.querySelectorAll(".btt-info");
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

    viewButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.model.columnDisplay = button.value;
        this.viewMode(this.model.columnDisplay);
        this.view.styleSelectedButton(viewButtons, this.model.columnDisplay);
      });
    });

    infoButtons.forEach((button) => {
      button.addEventListener("click", () => {
        this.infoDisplay(button.value);
        this.view.styleSelectedButton(infoButtons, button.value);
      });
    });

    searchInput.addEventListener("input", () => {
      if (searchInput.name == "villagers") {
        let filteredNpcs = this.model.filterSearchBox("npc");
        this.view.printNpcs(filteredNpcs);
        this.viewMode(this.model.columnDisplay);
      } else if (searchInput.name == "items") {
        let filteredItems = this.model.filterSearchBox("item");
        this.view.printItems(filteredItems);
        this.viewMode(this.model.columnDisplay);
      }
    });
  }

  viewMode(mode) {
    this.view.displayColumn(true, "liked");
    this.view.displayColumn(true, "loved");
    this.view.hideColumn(false);
    if (mode != "both") {
      this.view.displayColumn(false, mode == "liked" ? "loved" : "liked");
      this.view.displayEmptyTable(mode == "liked" ? "liked" : "loved");
      this.view.hideColumn(true);
    }
  }

  infoDisplay(type) {
    const otherType = type == "npc" ? "item" : "npc";
    const otherArticle = `${otherType}-info`;
    document.getElementById(otherArticle).innerHTML = "";
    document.getElementById(otherArticle).classList.add("hidden");
    document.getElementById("search-input").value = "";
    this.view.changeSearchBox(type);
    if (type == "npc") {
      this.view.printNpcs(this.model.definedNpcs);
    } else if (type == "item") {
      this.view.printItems(this.model.definedItems);
    }
    this.viewMode(this.model.columnDisplay);
  }
}
const model = new Model();
const view = new View();
const controller = new Controller(model, view);

controller.start();
