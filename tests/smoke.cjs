/*
 * Dependency-free application logic smoke tests. The DOM adapter below is a
 * lightweight test double, not a browser renderer. See README for browser tests.
 * Run: node tests/smoke.cjs
 */
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const html = fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ids = new Map(), store = new Map();
class ClassList {
 constructor(o){this.o=o}
 contains(c){return this.o.className.split(/\s+/).includes(c)}
 add(c){if(!this.contains(c))this.o.className=(this.o.className+' '+c).trim()}
 remove(c){this.o.className=this.o.className.split(/\s+/).filter(a=>a!==c).join(' ')}
 toggle(c,force){const on=force??!this.contains(c);on?this.add(c):this.remove(c);return on}
}
class Element {
 constructor(attrs={}){this.attrs=attrs;this.className=attrs.class||'';this.classList=new ClassList(this);this.style={setProperty:(k,v)=>{this.style[k]=v}};this.dataset={};for(const [k,v] of Object.entries(attrs))if(k.startsWith('data-'))this.dataset[k.slice(5)]=v;this._inner='';this.children=[];this.value=attrs.value||'';this.textContent='';this.options=[];this.offsetParent={};this.outerHTML='<span class="cat"></span>';}
 set innerHTML(v){this._inner=v;this.children=parse(v);for(const e of this.children)if(e.attrs.id)ids.set(e.attrs.id,e)}
 get innerHTML(){return this._inner}
 querySelectorAll(sel){if(sel==='button')return this.children.filter(e=>e.tag==='button');if(sel.startsWith('[data-')){let k=sel.slice(6,-1);return this.children.filter(e=>k in e.dataset)}return []}
 querySelector(sel){if(sel==='.cat')return new Element();if(sel==='.cat-large')return new Element();return null}
 append(e){this.children.push(e)}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]}
 focus(){}
 addEventListener(){}
 removeEventListener(){}
 remove(){}
 getBoundingClientRect(){return {left:0,top:0,width:100}}
 click(){this.onclick?.({currentTarget:this,target:this})}
}
function parse(markup){let result=[];for(const m of markup.matchAll(/<([a-z][\w-]*)(\s[^<>]*?)?>/gi)){let a={};for(const q of (m[2]||'').matchAll(/([\w-]+)\s*=\s*["']([^"']*)["']/g))a[q[1]]=q[2];const e=new Element(a);e.tag=m[1];result.push(e)}return result}
for(const el of parse(html.split('<script>')[0]))if(el.attrs.id)ids.set(el.attrs.id,el);
let body=new Element(); const fakeDocument={documentElement:{outerHTML:html.replace(/^<!doctype html>\s*/i,'')},getElementById:id=>ids.get(id)||null,createElement:()=>new Element(),querySelectorAll:()=>[],querySelector:sel=>sel==='.room'?new Element():null,addEventListener(){},activeElement:new Element(),body};
const context=vm.createContext({document:fakeDocument,localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},window:{scrollTo(){}},setTimeout:()=>0,clearTimeout(){},clearInterval(){},setInterval:()=>0,cancelAnimationFrame(){},innerWidth:1000,innerHeight:700,confirm:()=>true,console});
const run=s=>vm.runInContext(s,context);
run(script);
assert.equal(run('config().letters.length'),12);
assert.equal(run('data.opened.length'),0);
run('enter()'); assert.match(ids.get('modalContent').innerHTML,/finally here/);
run('data.welcomeSeen=true; closeModal(); cabinet()');assert.match(ids.get('modalContent').innerHTML,/12 more letters/);
run('showEnvelope(0); shakeEnvelope(0)');assert.match(ids.get('shakeResult').innerHTML,/polaroid/);assert.ok(run("data.stamps.includes('shake')"));
for(let i=0;i<12;i++)run('revealLetter('+i+')');
assert.equal(run('data.opened.length'),12);assert.equal(ids.get('letterCount').textContent,'12 of 12');
run('revealLetter(0)');assert.equal(run('data.opened.length'),12);
run('cabinet(); goldenEnding()');assert.equal(run('data.finalOpened'),true);assert.ok(run("data.stamps.includes('final')"));
run('writeDesk()');ids.get('replyText').value='A small note';ids.get('replySend').click();assert.equal(run('data.replies[0].text'),'A small note');
run('timeCapsule()');ids.get('capsuleText').value='A private future note 71942';ids.get('capsuleDate').value='2099-02-14';ids.get('sealCapsule').click();assert.match(ids.get('capsuleList').innerHTML,/Sleeping until/);
run('designStamp()');ids.get('stampLabel').value='Always';ids.get('stampIcon').value='♡';ids.get('stampColor').value='#cbb0e8';ids.get('collectStamp').click();assert.equal(run('data.customStamps[0].label'),'Always');
run('calendar()');ids.get('modalContent').querySelectorAll('[data-date]')[0].click();assert.equal(run('data.dates[0]'),0);
run('catModal(); petCat(); petCat(); petCat(); petCat(); petCat()');assert.equal(run('data.catPets'),5);assert.ok(run("data.stamps.includes('cat')"));
run('missingGame(); closeModal(); letterList(); closeModal(); memories(); closeModal(); writeDesk(); closeModal(); missingGame()');assert.equal(run('data.clues.length'),3);assert.match(ids.get('modalContent').innerHTML,/missing letter is found/);
run('sortGame()');
for(let i=0;i<12;i++){let color=ids.get('sortPrompt').textContent.split(' ').at(-1).replace('.','');ids.get('modalContent').querySelectorAll('[data-sort]')[['lavender','blush','sage'].indexOf(color)].click()}
assert.ok(run("data.stamps.includes('sort')"));
let exported;
context.captureExport=s=>exported=s;
run("data.settings.recipient='Momo'; data.settings.letterEdits={0:{title:'For you',text:'Personalized <love> & care.'}}; download=(name,contents)=>captureExport(contents); exportGift()");
assert.match(exported,/^const GIFT_PAYLOAD = \/\*__GIFT_PAYLOAD__\*\/\{/m);
assert.ok(exported.includes('Personalized \\u003clove\\u003e \\u0026 care.'));
assert.doesNotMatch(exported,/A small note/);assert.doesNotMatch(exported,/A private future note 71942/);
new Function(exported.match(/<script>([\s\S]*?)<\/script>/)[1]);
assert.ok(JSON.parse(store.get('post-office-of-us-v1')).opened.length===12);
console.log('PASS: init, welcome, locked cabinet, opening all letters, deduplication, envelope surprise, final letter, replies, time capsule, custom stamps, dates, cat pets, clues, mail sorting, persisted state, personalized export, and export privacy.');
