const E=require('./engine');
const start=Number(process.argv[2]||0), end=Number(process.argv[3]||100000);
const counts=new Map();let valid=0,invalid=0;const chars=['A','B','C','D'];
for(let n=start;n<end;n++){
 let x=n;const path=Array(10);
 for(let i=9;i>=0;i--){path[i]=chars[x%4];x=Math.floor(x/4);}
 try{const r=E.runPath(path,{seed:20261128});valid++;counts.set(r.ending.id,(counts.get(r.ending.id)||0)+1);}catch(e){invalid++;}
}
console.log(JSON.stringify({start,end,valid,invalid,counts:[...counts.entries()]}));
