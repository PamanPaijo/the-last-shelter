const E=require('./engine');
const start=Date.now();
const counts=new Map();
let valid=0, invalid=0;
const chars=['A','B','C','D'];
for(let n=0;n<Math.pow(4,10);n++){
  let x=n; const path=Array(10);
  for(let i=9;i>=0;i--){path[i]=chars[x%4];x=Math.floor(x/4);}
  try {
    const r=E.runPath(path,{seed:20261128});
    valid++;
    counts.set(r.ending.id,(counts.get(r.ending.id)||0)+1);
  } catch(e) { invalid++; }
}
console.log(JSON.stringify({total:Math.pow(4,10),valid,invalid,reachable:[...counts.entries()].sort((a,b)=>a[0].localeCompare(b[0])),elapsedMs:Date.now()-start},null,2));
