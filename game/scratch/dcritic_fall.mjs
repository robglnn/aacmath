import { spawn } from "node:child_process";
import { chromium } from "playwright";
import path from "node:path";
const port = 4655;
const kill = (p) => p && spawn("taskkill", ["/pid", String(p), "/t", "/f"], { stdio: "ignore", shell: true });
const wait = (u,t)=>{const s=Date.now();return new Promise((r,j)=>{const g=async()=>{try{if((await fetch(u)).ok)return r();}catch{};if(Date.now()-s>t)return j(new Error("x"));setTimeout(g,250);};g();});};
const server = spawn("npx", ["vite","--port",String(port),"--strictPort"], { cwd: path.resolve(import.meta.dirname,".."), stdio:"pipe", shell:true });
const out={};
try{
 await wait(`http://localhost:${port}/`,30000);
 const b=await chromium.launch();const page=await b.newPage({viewport:{width:640,height:400}});
 await page.goto(`http://localhost:${port}/`,{waitUntil:"load"});
 await page.waitForTimeout(4000);
 await page.evaluate(()=>window.__axiomDebug.districtGate.open({instant:true}));
 const UX=-Math.SQRT1_2,UZ=-Math.SQRT1_2,NX=UZ,NZ=-UX;
 const toW=(lx,lz)=>({x:UX*lz+NX*lx,z:UZ*lz+NZ*lx});
 await page.evaluate(()=>{
  const p=window.__axiomDebug.player;
  window.__q={
   run(x,z,yaw,frames){
    const g=p.groundHeightAt(x,z); if(g===null)return{err:1};
    p.position.set(x,g+1.3,z);p.velocity.set(0,0,0);p.grounded=true;p.sliding=false;p.slideTimer=0;p.yaw=yaw;
    let respawn=0,minY=Infinity,lift=null,prev=p.position.clone();
    for(let n=0;n<frames;n++){
     p.input.keys.clear();p.input.keysPressed.clear();
     p.input.keys.add("KeyW");p.input.keys.add("ShiftLeft");
     const before=p.position.y;
     p.update(1/60);
     const q=p.position;
     if(lift===null && q.y-before>0.5){
      // identify what it mantled onto
      const ray=new (window.__axiomDebug.scene.constructor===Object?Object:Object)();
      lift={n,from:+before.toFixed(2),to:+q.y.toFixed(2),pos:[+q.x.toFixed(2),+q.z.toFixed(2)]};
     }
     minY=Math.min(minY,q.y);
     if(prev.distanceTo(q)>5)respawn++;
     prev=q.clone();
    }
    p.input.keys.clear();
    return{respawn,minY:+minY.toFixed(2),lift,end:[+p.position.x.toFixed(2),+p.position.y.toFixed(2),+p.position.z.toFixed(2)]};
   },
   // what collider mesh is directly under a point, and what is its top?
   under(x,z){
    const T=window.__axiomDebug;
    const THREE=T.player.character.constructor;
    const cs=T.world.colliders.map(c=>c.mesh);
    const R=new (Object.getPrototypeOf(T.player).constructor);
    return null;
   }
  };
 });
 const runs=[];
 for(let i=0;i<24;i++){
  const phi=(i/24)*Math.PI*2;
  for(const off of [0,25,45,65,80,-25,-45,-65,-80]){
   const lx=Math.sin(phi)*9.5, lz=70+Math.cos(phi)*9.5;
   const w=toW(lx,lz);
   const t=toW(Math.sin(phi)*30,70+Math.cos(phi)*30);
   const yaw=Math.atan2(t.x-w.x,t.z-w.z)+off*Math.PI/180;
   const r=await page.evaluate(([x,z,y,f])=>window.__q.run(x,z,y,f),[w.x,w.z,yaw,300]);
   if(!r.err) runs.push({phi:Math.round(phi*180/Math.PI),off,...r});
  }
 }
 out.total=runs.length;
 const fell=runs.filter(r=>r.respawn>0||r.minY<-5);
 out.fellCount=fell.length;
 out.fell=fell.map(r=>({phi:r.phi,off:r.off,minY:r.minY,respawn:r.respawn,lift:r.lift}));
 const lifted=runs.filter(r=>r.lift);
 out.liftedCount=lifted.length;
 out.lifts=lifted.slice(0,12).map(r=>({phi:r.phi,off:r.off,lift:r.lift,minY:r.minY,respawn:r.respawn}));
 await b.close();
}finally{kill(server.pid);}
console.log(JSON.stringify(out,null,1));
