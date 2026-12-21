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

    // esta es la lista que se va a filtrar
    this.model.definedNpcs = this.model.npcs.map((npc) => ({
      npcName: npc.name,
      gifts: this.model.npcGifts(npc.name),
    }));

    document.querySelector(".btt-villagers").addEventListener("click", () => {
      this.view.printNpcs(this.model.definedNpcs);
      this.view.changeSearchBox(0);
    });

    document.querySelector(".btt-items").addEventListener("click", () => {
      this.view.changeSearchBox(1);
    });

    searchInput.addEventListener("input", () => {
      if (searchInput.name == "villagers") {
        let filteredNpcs = this.model.filterNpcs();
        this.view.printNpcs(filteredNpcs);
      }
    });
  }
}
const model = new Model();
const view = new View();
const controller = new Controller(model, view);

controller.start();
