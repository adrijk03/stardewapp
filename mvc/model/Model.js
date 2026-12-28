class Model {
  constructor() {
    this.columnDisplay = "both";
    this.npcs = [];
    this.items = [];
    this.gifts = [];
    this.universals = [];
    this.definedNpcs = [];
    this.definedItems = [];
    this.filteredNpcs = [];
    this.filteredItems = [];
  }
  async loadJSON(file) {
    const response = await fetch(`mvc/model/data/${file}.json`);
    if (!response.ok) {
      throw new Error(`No se pudo cargar ${file}.json`);
    }
    return response.json();
  }

  async loadData() {
    const [npcs, items, gifts, universals] = await Promise.all(
      ["npcs", "items", "gifts", "universals"].map((f) => this.loadJSON(f)),
    );

    this.npcs = npcs.sort((a, b) => a.name.localeCompare(b.name));
    this.items = items.sort((a, b) => a.name.localeCompare(b.name));
    const npcNames = new Map(npcs.map((n) => [n.id, n.name]));
    const itemNames = new Map(items.map((i) => [i.id, i.name]));

    const levels = ["loved", "liked", "disliked", "hated", "neutral"];
    this.gifts = gifts.flatMap((entry) =>
      levels.flatMap((level) =>
        (entry[level] ?? []).map((id) => ({
          npcId: entry.npc,
          npc: npcNames.get(entry.npc),
          name: itemNames.get(id),
          level,
        })),
      ),
    );

    this.universals = universals.map((u) => ({
      name: itemNames.get(u.item),
      level: u.level,
    }));

    this.definedNpcs = this.npcs.map((npc) => ({
      name: npc.name,
      gifts: this.npcGifts(npc.id),
    }));

    this.definedItems = this.items.map((item) => ({
      name: item.name,
      img: item.img,
      loved: this.itemReactions(item.name, "loved"),
      liked: this.itemReactions(item.name, "liked"),
    }));
  }

  npcGifts(npcId) {
    const gifts = this.gifts.filter((g) => g.npcId === npcId);
    const names = new Set(gifts.map((g) => g.name));
    const universals = this.universals.filter((u) => !names.has(u.name));
    return [...gifts, ...universals]
      .map((gift) => ({
        npcId,
        name: gift.name,
        level: gift.level,
        img: this.items.find((i) => i.name === gift.name).img,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  itemReactions(item, level) {
    return this.definedNpcs
      .filter((n) =>
        n.gifts.find(
          (g) =>
            g.name == item && g.level == (level == "loved" ? "loved" : "liked"),
        ),
      )
      .map((n) => n.name);
  }

  filterSearchBox(type) {
    const text = document
      .getElementById("search-input")
      .value.trim()
      .toLowerCase();
    const defined = type == "npc" ? this.definedNpcs : this.definedItems;
    const filtered = text
      ? defined.filter((n) => String(n.name).toLowerCase().startsWith(text))
      : [...defined];
    if (type == "npc") {
      this.filteredNpcs = filtered;
      return this.filteredNpcs;
    } else if (type == "item") {
      this.filteredItems = filtered;
      return this.filteredItems;
    }
  }
}
