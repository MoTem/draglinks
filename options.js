"use strict";
const get = id => document.getElementById(id);
let config, editing = null;
function save() {
  config.revision = crypto.randomUUID();
  get("status").textContent = "Saving…";
  browser.storage.local.set({dragLinksV2:config}).then(() => {
    get("status").textContent = "Saved";
  }).catch(() => { get("status").textContent = "Save failed"; });
}
function mapping() {
  const dirs = config.horizontal ? ["Right","Left"] : ["Up","Down"];
  if (config.swap) dirs.reverse();
  get("mapping").textContent = dirs[0] + " opens in the background. " + dirs[1] + " switches to the new tab.";
}
function render() {
  const engines = [...DL.engines, ...config.custom];
  get("actions").replaceChildren();
  DL.dirs.forEach(dir => {
    const action = config.actions[dir];
    const row = get("direction-row").content.firstElementChild.cloneNode(true);
    const label = row.firstChild;
    label.firstChild.textContent = DL.arrows[dir];
    label.append(dir[0].toUpperCase() + dir.slice(1));
    const select = row.querySelector("select");
    select.id = label.htmlFor = dir;
    select.add(new Option("Disabled",""));
    for (const e of engines) select.add(new Option(e.name,e.url));
    select.value = action.url;
    const box = row.querySelector("input");
    box.checked = action.background;
    box.disabled = !action.url;
    box.onchange = () => { action.background = box.checked; save(); };
    select.onchange = () => {
      action.url = select.value;
      action.label = engines.find(e => e.url === action.url)?.name ?? "";
      box.disabled = !action.url;
      save();
    };
    get("actions").append(row);
  });
  get("custom").replaceChildren();
  for (const engine of config.custom) {
    const row = get("custom-row").content.firstElementChild.cloneNode(true);
    row.firstChild.textContent = engine.name + (DL.template(engine.url) ? "" : " (check URL)");
    row.children[1].onclick = () => {
      editing = engine;
      get("engine").value = engine.name;
      get("url").value = engine.url;
      get("submit").textContent = "Save changes";
      get("cancel").hidden = false;
      get("engine").focus();
    };
    row.lastChild.onclick = () => {
      const used = Object.values(config.actions).filter(a => a.url === engine.url);
      if (!confirm("Remove " + engine.name + "?" + (used.length ? " Assigned directions will be disabled." : ""))) return;
      for (const a of used) Object.assign(a,{url:"",label:""});
      config.custom = config.custom.filter(e => e !== engine);
      if (editing === engine) get("editor").reset();
      render();
      save();
    };
    get("custom").append(row);
  }
}
async function init() {
  config = DL.read(await browser.storage.local.get());
  render();
  mapping();
  for (const key of ["adjacent","swap","hint","horizontal","distance"]) {
    const input = get(key);
    if (input.type === "checkbox") input.checked = config[key];
    else input.value = String(config[key]);
    input.onchange = () => {
      config[key] = key === "horizontal" ? input.value === "true" :
        key === "distance" ? input.valueAsNumber : input.checked;
      mapping();
      save();
    };
  }
  get("distance").oninput = () => { get("pixels").textContent = get("distance").value + " px"; };
  get("distance").oninput();
  get("editor").onreset = () => {
    editing = null;
    get("submit").textContent = "Add engine";
    get("cancel").hidden = true;
  };
  get("editor").onsubmit = event => {
    event.preventDefault();
    const name = get("engine").value.trim();
    const url = get("url").value.trim();
    if (!name || !DL.template(url)) return alert("Enter a name and a valid HTTP(S) URL containing {%text%} after the hostname.");
    if (/^http:/i.test(url) && !confirm("This engine sends searches over unencrypted HTTP. Continue?")) return;
    if ([...DL.engines,...config.custom].some(e => e !== editing &&
      (e.url === url || e.name.toLowerCase() === name.toLowerCase()))) {
      return alert("That name or URL already exists. Choose another.");
    }
    if (editing) {
      for (const a of Object.values(config.actions)) {
        if (a.url === editing.url) Object.assign(a,{url,label:name});
      }
      Object.assign(editing,{name,url});
    } else config.custom.push({name,url});
    get("editor").reset();
    render();
    save();
  };
}
init().catch(() => { get("status").textContent = "Could not load preferences"; });
