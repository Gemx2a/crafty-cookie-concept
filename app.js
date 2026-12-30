const catalog = window.CATALOG;
const chips = document.getElementById("chips");
const catalogEl = document.getElementById("catalog");
const mosaic = document.getElementById("mosaic");
const lightbox = document.getElementById("lightbox");
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");

function money(n) {
  return "$" + n.toFixed(2);
}

function priceLabel(item) {
  return item.priceType === "variable" ? "Starting at " + money(item.price) : money(item.price);
}

function renderChips() {
  const all = document.createElement("button");
  all.type = "button";
  all.textContent = "All";
  all.className = "on";
  all.addEventListener("click", () => show("all"));
  chips.append(all);
  catalog.categories.forEach((cat) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = cat.name;
    b.dataset.slug = cat.slug;
    b.addEventListener("click", () => show(cat.slug));
    chips.append(b);
  });
}

function show(slug) {
  [...chips.querySelectorAll("button")].forEach((b) => {
    b.classList.toggle("on", slug === "all" ? b.textContent === "All" : b.dataset.slug === slug);
  });
  [...catalogEl.querySelectorAll(".category")].forEach((sec) => {
    sec.hidden = slug !== "all" && sec.dataset.slug !== slug;
  });
}

function renderCatalog() {
  catalog.categories.forEach((cat) => {
    const sec = document.createElement("section");
    sec.className = "category";
    sec.dataset.slug = cat.slug;
    const h = document.createElement("h3");
    h.textContent = cat.name;
    sec.append(h);
    if (cat.header) {
      const hint = document.createElement("p");
      hint.className = "hint";
      hint.textContent = cat.header;
      sec.append(hint);
    }
    const grid = document.createElement("div");
    grid.className = "grid";
    cat.items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "product";
      if (item.img) {
        const img = document.createElement("img");
        img.src = item.img;
        img.alt = item.name;
        img.loading = "lazy";
        card.append(img);
      }
      const body = document.createElement("div");
      const title = document.createElement("h4");
      title.textContent = item.name;
      const price = document.createElement("p");
      price.className = "price";
      price.textContent = priceLabel(item);
      body.append(title, price);
      if (item.description) {
        const d = document.createElement("p");
        d.textContent = item.description;
        body.append(d);
      }
      const a = document.createElement("a");
      a.className = "btn ghost small";
      a.href = item.href;
      a.textContent = "Order on Bakesy";
      body.append(a);
      card.append(body);
      grid.append(card);
    });
    sec.append(grid);
    catalogEl.append(sec);
  });
}

function renderGallery() {
  catalog.gallery.forEach((src, i) => {
    const b = document.createElement("button");
    b.type = "button";
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Gallery photo " + (i + 1) + " from The Crafty Cookie";
    img.loading = "lazy";
    b.append(img);
    b.addEventListener("click", () => {
      lightbox.querySelector("img").src = src;
      lightbox.querySelector("img").alt = img.alt;
      lightbox.showModal();
    });
    mosaic.append(b);
  });
}

function fillList(id, values) {
  const ul = document.getElementById(id);
  values.forEach((v) => {
    const li = document.createElement("li");
    li.textContent = v;
    ul.append(li);
  });
}

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
nav.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
});
lightbox.querySelector(".close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

renderChips();
renderCatalog();
renderGallery();
fillList("flavors", catalog.cakeFlavors);
fillList("icings", catalog.icings);
