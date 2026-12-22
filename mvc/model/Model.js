class Model {
  constructor() {
    this.npcs = [];
    this.items = [];
    this.gifts = [];
    this.universals = [];
    this.definedNpcs = [];
    this.filteredNpcs = [];
  }
  async loadGiftData() {
    try {
      const response = await fetch("mvc/model/giftData.xml");

      if (!response.ok) {
        throw new Error("Couldn't load XML file");
      }

      const xmlText = await response.text();
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, "application/xml");

      return xmlDoc;
    } catch (error) {
      // ¿Qué devuelve modelo en caso de error?
      return false;
    }
  }

  async loadNpcs() {
    const xmlDoc = await this.loadGiftData();
    if (!xmlDoc) {
      // ¿Qué devuelve en caso de error?
      return false;
    }

    const npcsXML = Array.from(xmlDoc.getElementsByTagName("npc"));
    const npc = npcsXML
      .map((u) => ({
        name: u.getAttribute("name"),
        img: u.getAttribute("img"),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    this.npcs = npc;
    return this.npcs;
  }

  async loadItems() {
    const xmlDoc = await this.loadGiftData();
    if (!xmlDoc) {
      // ¿Qué devuelve en caso de error?
      return false;
    }

    const itemsXML = Array.from(xmlDoc.getElementsByTagName("item"));
    const item = itemsXML
      .map((u) => ({
        name: u.getAttribute("name"),
        img: u.getAttribute("img"),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    this.items = item;
    return this.items;
  }

  async loadGifts() {
    const xmlDoc = await this.loadGiftData();
    if (!xmlDoc) {
      // ¿Qué devuelve en caso de error?
      return false;
    }

    const giftsXML = Array.from(xmlDoc.getElementsByTagName("gift"));
    const gift = giftsXML.map((u) => ({
      npc: u.getAttribute("npc"),
      name: u.getAttribute("name"),
      level: u.getAttribute("level"),
    }));

    this.gifts = gift;
    return this.gifts;
  }

  async loadUniversals() {
    const xmlDoc = await this.loadGiftData();
    if (!xmlDoc) {
      // ¿Qué devuelve en caso de error?
      return false;
    }

    const universalsXML = Array.from(xmlDoc.getElementsByTagName("universal"));
    const universal = universalsXML.map((u) => ({
      name: u.getAttribute("name"),
      level: u.getAttribute("level"),
    }));

    this.universals = universal;
    return this.universals;
  }

  npcGifts(npc) {
    const gifts = this.gifts.filter((g) => g.npc === npc);
    const names = new Set(gifts.map((g) => g.name));
    const universals = this.universals.filter((u) => !names.has(u.name));
    return [...gifts, ...universals]
      .map((gift) => ({
        npc,
        name: gift.name,
        level: gift.level,
        img: this.items.find((i) => i.name === gift.name).img,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  filterNpcs() {
    const text = document
      .getElementById("search-input")
      .value.trim()
      .toLowerCase();
    this.filteredNpcs = text
      ? this.definedNpcs.filter((n) =>
          String(n.name).toLowerCase().startsWith(text),
        )
      : [...this.definedNpcs];
    return this.filteredNpcs;
  }

  itemNpcsLiked(item) {
    return this.definedNpcs
      .filter((n) => n.gifts.find((g) => g.name == item && g.level == "liked"))
      .map((n) => n.name);
  }

  itemNpcsLoved(item) {
    return this.definedNpcs
      .filter((n) => n.gifts.find((g) => g.name == item && g.level == "loved"))
      .map((n) => n.name);
  }

  filterItems() {
    const text = document
      .getElementById("search-input")
      .value.trim()
      .toLowerCase();
    this.filteredItems = text
      ? this.definedItems.filter((i) =>
          String(i.name).toLowerCase().startsWith(text),
        )
      : [...this.definedItems];
    return this.filteredItems;
  }
}
