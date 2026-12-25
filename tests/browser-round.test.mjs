import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

function setup() {
  const source=readFileSync(new URL('../docs/try-it.html',import.meta.url),'utf8');
  const script=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
  const elements=new Map(), listeners=new Map(), shapes=[];
  let now=0, pending=null, seed=12345;
  const math=Object.create(Math);
  math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
  function makeElement(){
    return {textContent:'',disabled:false,events:{},getBoundingClientRect:()=>({left:0,top:0,width:840,height:600}),getContext:()=>context,focus(){},setPointerCapture(){},
      addEventListener(name,fn){this.events[name]=fn;}};
  }
  const context=new Proxy({ellipse(x,y,rx,ry){shapes.push({x,y,rx,ry});},fillRect(){shapes.length=0;}},{get(t,k){return t[k]??(()=>{});}});
  function $(id){if(!elements.has(id))elements.set(id,makeElement());return elements.get(id);}
  vm.runInNewContext(script,{document:{getElementById:$,addEventListener:(name,fn)=>listeners.set(name,fn)},Math:math,performance:{now:()=>now},requestAnimationFrame:fn=>{pending=fn;return 1;},cancelAnimationFrame:()=>pending=null});
  function frame(n){for(let i=0;i<n;i++){now+=25;const fn=pending;pending=null;fn?.(now);}}
  return {$:(id)=>$('play-'+id), frame, shapes};
}
function score(el){return Number(el.textContent);}
test('player and computer collect marbles, conserve score, pause, finish and restart',()=>{
 const {$,frame}=setup();
 $('start').onclick();$('field').events.keydown({key:' ',preventDefault(){}});
 frame(120);$('pause').onclick();const t=score($('time'));frame(100);assert.equal(score($('time')),t);
 $('pause').onclick();$('field').events.keydown({key:' ',preventDefault(){}});frame(3000);
 assert.match($('status').textContent,/Round complete/);
 const scores=Array.from({length:4},(_,i)=>score($('score'+i)));
 assert(scores[0]>0,'Mint can collect marbles using input');
 assert(scores.slice(1).some(n=>n>0),'computer players collect marbles');
 assert.equal(scores.reduce((a,b)=>a+b)+score($('left')),28);
 $('start').onclick();assert.equal(score($('left')),28);assert.equal(score($('score0')),0);
});
