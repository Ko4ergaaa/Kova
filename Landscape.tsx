import {useEffect,useRef} from 'react'
export function Landscape(){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const c=ref.current!.getContext('2d')!
 let seed=41
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 function box(x:number,y:number,w:number,h:number,color:string){
 c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)
 }
 const sky=c.createLinearGradient(0,0,0,87)
 ;['#374a95','#9176cd','#fa979c','#ffd396'].forEach((v,i)=>sky.addColorStop(i/3,v))
 c.fillStyle=sky;c.fillRect(0,0,480,120)
 for(let i=0;i<90;i++)box(rand()*480,rand()*40,1,1,'#ffffff90')
 for(let i=0;i<22;i++){
 const x=rand()*480,y=rand()*50+10
 for(let j=0;j<5;j++)box(x+rand()*22,y+rand()*5,Math.floor(rand()*30+4),2,'#ffb4bc50')
 }
 for(let y=-15;y<=15;y++){
 const r=Math.round(Math.sqrt(225-y*y))
 box(341-r,53+y,2*r+1,1,'#fff6c1')
 }
 function pine(x:number,y:number,h:number,col:string){
 box(x,y-h,1,h,col)
 for(let k=2;k<h*.9;k++){
 const r=Math.floor(k*.21*(.65+(k%5)*.11))
 box(x-r,y-h+k,2*r+1,1,col)
 }
 }
 for(let l=0;l<3;l++){
 const col=['#9c659d','#594d91','#323870'][l]
 let noise=0
 for(let x=0;x<480;x++){
 noise=noise*.91+rand()*3-1.5
 const y=Math.floor(78+l*5-Math.min(1,Math.abs(x-345)/95)*(28+11*Math.sin(x*.056+l*2)+6*Math.cos(x*.12)+noise))
 box(x,y,1,100-y,col)
 if(l===2&&rand()<.26)pine(x,y+3,Math.floor(rand()*12+5),col)
 }
 }
 for(let y=87;y<120;y++){
 box(0,y,480,1,y<93?'#a678b6':'#6963a3')
 for(let j=0;j<24;j++)box(rand()*480,y,Math.floor(rand()*20),1,'#43397766')
 box(341+(rand()-.5)*27,y,Math.floor(rand()*19),1,'#ffc399')
 }
 for(let x=0;x<480;x++){
 const d=Math.abs(x-341)
 if(d<48)continue
 const y=Math.floor(117-(d-48)*.35+Math.sin(x*.09)*3)
 box(x,y,1,120,'#141e43')
 if(rand()<.18)pine(x,y+5,Math.floor(10+rand()*Math.min(66,d*.48)),'#141e43')
 }
 },[])
 return <canvas ref={ref} width="480" height="120"/>
}
