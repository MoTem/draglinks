const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const read = name => fs.readFileSync(__dirname + "/../" + name, "utf8");
const manifest = JSON.parse(read("manifest.json"));
for (const file of [...manifest.background.scripts,...manifest.content_scripts[0].js,"options.js"]) new vm.Script(read(file));
const listeners = {}, opened = [];
let handler, pending, invalidate, reads=0, writes=0, encoded=0; const messages=[];
class Element {
  matches(selector) { return selector.includes("textarea"); }
}
const el = Object.assign(new Element(), {value:"memes & jokes",selectionStart:0,selectionEnd:13});
const browser = {
  runtime:{id:"test",onMessage:{addListener(fn){handler=fn;}},
    sendMessage(msg){messages.push(structuredClone(msg));return pending=handler(msg,{id:"test",tab:{windowId:4,index:7}});}},
  tabs:{create(opts){opened.push(opts);}},
  storage:{local:{get:async()=>{reads++;return {}},onChanged:{addListener(fn){invalidate=fn}}}}
};
const context=vm.createContext({URL,browser,console,Element,AbortController,encodeURIComponent(s){encoded++;return encodeURIComponent(s)},
  document:{createElement:()=>({style:{},attachShadow(){return {set textContent(v){writes++}}},remove(){this.isConnected=false}}),documentElement:{append(el){el.isConnected=true}}},
  window:{addEventListener(name,fn,options){listeners[name]=fn; options?.signal?.addEventListener("abort",()=>delete listeners[name]);}}});
vm.runInContext(read("gesture.js"),context);
const dl=vm.runInContext(read("core.js")+"\nDL",context);
const config=dl.read({});
const run=(dx,dy,value="memes & jokes",type="text",cfg=config)=>dl.resolve(cfg,{dx,dy,type,value});
for (const [x,y,d] of [[0,-24,"up"],[0,24,"down"],[-24,0,"left"],[24,0,"right"]]) {
  for (const term of ["memes & jokes","C++ #1 & ?foo=💙","$& 100% 日本語"]) {
    const a=run(x,y,term), url=new URL(a.url);
    assert.equal(a.dir,d);
    assert.equal(a.active,false);
    assert.equal(url.searchParams.get("q"),term);
    assert.equal(url.searchParams.get("udm"),d==="left"?"2":null);
  }
}
const old=dl.read({drag_text_up:"https:www.google.com/search?q={%text%}",drag_text_down:"https://example.org/?s={%text%}",drag_text_downName:"Mine",drag_text_bdown:false,drag_text_left:"",open_next_to_current:false});
assert.equal(old.custom.length,1);
assert.equal(old.adjacent,false);
assert.equal(run(0,20,"x","text",old).label,"Mine");
assert.equal(run(0,20,"x","text",old).active,true);
assert.equal(run(-25,0,"x","text",old),undefined);
assert.equal(run(3,4),undefined);
assert.equal(run(0,24,"javascript:void(0)","link"),undefined);
for(const horizontal of [true,false]) for(const swap of [true,false]) {
  const a=run(25,25,"https://example.com","link",{...config,horizontal,swap});
  assert.equal(a.active,horizontal===swap);
}
vm.runInContext(read("background-script.js"),context);
vm.runInContext(read("drag.js"),context);
function fire(name,path=[],trusted=true) {
  listeners[name]?.({type:name,isTrusted:trusted,button:0,composedPath:()=>path,screenX:100,
    screenY:name==="dragstart"?100:70,dataTransfer:{},preventDefault(){}});
}
setImmediate(async()=>{
  assert.equal(reads,0); encoded=0; assert.deepEqual(Object.keys(listeners),["dragstart"]);
  for(const end of ["dragend","pagehide"]) {
    fire("dragstart",[el]); await pending; fire("dragover"); fire(end); fire("drop");
  }
  fire("dragstart",[el]); await pending; fire("drop",[el]);
  fire("dragstart",[el],false); fire("drop");
  fire("dragstart",[el]); await pending; writes=0; for(let i=0;i<1000;i++)fire("dragover"); assert.equal(encoded,0); assert.equal(writes,1);assert(messages.every(m=>JSON.stringify(m)===JSON.stringify({type:"preview"}))); fire("drop"); fire("dragend");
  await pending;
  assert.equal(encoded,1); assert.equal(reads,1); assert.deepEqual(Object.keys(listeners),["dragstart"]); invalidate(); await browser.runtime.sendMessage({type:"preview"}); assert.equal(reads,2); assert.equal(opened.length,1);
  assert.equal(opened[0].index,8);
  assert.equal(opened[0].windowId,4);
  assert.equal(opened[0].url,"https://www.google.com/search?q=memes%20%26%20jokes");
  await browser.runtime.sendMessage({type:"text",dx:0,dy:30,value:"private",revision:"stale"});
  assert.equal(opened.length,1);
  assert.equal(dl.template("https://example.com/?q={%text%}"),true);
  assert.equal(dl.template("https://{%text%}.example.com/"),false);
  assert.equal(dl.template("https://user:pw@example.com/?q={%text%}"),false);
  assert.equal(dl.template("javascript:alert('{%text%}')"),false);
  assert.equal(dl.template("https://example.com/?q={%TEXT%}"),false);
  console.log("Passed: parsing, direction, encoding, migration, threshold, links, cancellation, editable targets, tab placement",opened);
});
