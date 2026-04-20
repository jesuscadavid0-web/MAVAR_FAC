class Storage {
  static get(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
  }

  static set(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }
}

// AUTH
class Auth {
  static login() {
    const u = user.value;
    const p = pass.value;
    const users = Storage.get("users");

    const found = users.find(x => x.u === u && x.p === p);

    if (found) {
      localStorage.setItem("session", u);
      UI.start();
    } else alert("Error");
  }

  static register() {
    const users = Storage.get("users");
    users.push({ u: newUser.value, p: newPass.value });
    Storage.set("users", users);
    alert("Creado");
  }

  static logout() {
    localStorage.removeItem("session");
    location.reload();
  }
}

// UI
class UI {
  static start() {
    auth.classList.add("hidden");
    app.classList.remove("hidden");
    Inventory.render();
    Sales.render();
    UI.dashboard();
  }

  static show(section) {
    document.querySelectorAll("main section").forEach(s => s.classList.add("hidden"));
    document.getElementById(section).classList.remove("hidden");
  }

  static dashboard() {
    const inv = Storage.get("inventory");
    const sales = Storage.get("sales");

    totalProducts.innerText = "Productos: " + inv.length;
    totalSales.innerText = "Ventas: " + sales.length;
  }
}

// INVENTARIO
class Inventory {
  static add() {
    const data = Storage.get("inventory");

    data.push({
      name: pName.value,
      price: +pPrice.value,
      stock: +pStock.value
    });

    Storage.set("inventory", data);
    this.render();
  }

  static delete(i) {
    const data = Storage.get("inventory");
    data.splice(i, 1);
    Storage.set("inventory", data);
    this.render();
  }

  static render() {
    const data = Storage.get("inventory");
    invList.innerHTML = "";

    saleSelect.innerHTML = "";

    data.forEach((p, i) => {
      invList.innerHTML += `
        <li>
          ${p.name} - $${p.price} - Stock: ${p.stock}
          <button onclick="Inventory.delete(${i})">X</button>
        </li>
      `;

      saleSelect.innerHTML += `<option value="${i}">${p.name}</option>`;
    });
  }
}

// VENTAS
class Sales {
  static sell() {
    const inv = Storage.get("inventory");
    const sales = Storage.get("sales");

    const i = saleSelect.value;
    const qty = +saleQty.value;

    if (inv[i].stock < qty) return alert("Sin stock");

    inv[i].stock -= qty;

    sales.push({
      product: inv[i].name,
      qty,
      total: qty * inv[i].price,
      date: new Date().toLocaleString()
    });

    Storage.set("inventory", inv);
    Storage.set("sales", sales);

    Inventory.render();
    this.render();
  }

  static render() {
    const data = Storage.get("sales");
    salesList.innerHTML = "";

    data.forEach(s => {
      salesList.innerHTML += `
        <li>${s.date} - ${s.product} x${s.qty} = $${s.total}</li>
      `;
    });
  }
}

// AUTO LOGIN
if (localStorage.getItem("session")) {
  UI.start();
}