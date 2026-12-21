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

    // esta es la lista que se va a filtrar
    const npcData = this.model.npcs.map((npc) => ({
      npcName: npc.name,
      gifts: this.model.npcGifts(npc.name),
    }));

    document.querySelector(".btt-villagers").addEventListener("click", () => {
      this.view.printNpcs(npcData);
      this.view.changeSearchBox("villagers");
    });

    document.querySelector(".btt-items").addEventListener("click", () => {
      this.view.changeSearchBox("items");
    });
  }
}
const model = new Model();
const view = new View();
const controller = new Controller(model, view);

controller.start();
