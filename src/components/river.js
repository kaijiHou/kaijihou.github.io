// Project the room in artwork coordinates so lights, water and touch targets
// stay attached to the scenery across object-fit crops.
export function framing(w,h,phone) {
  const W=phone?852:1585,H=phone?1846:992
  const scale=Math.max(w/W,h/H)
  return {width:W*scale,height:H*scale,left:(w-W*scale)/2,top:(h-H*scale)*(phone?.47:matchMedia('(min-aspect-ratio:19/10) and (max-height:520px)').matches?.28:.34),scale}
}
const beads=Array.from({length:49},()=>[Math.random(),Math.random(),Math.random()])
export function river(ctx,img,phone,t){
 const pi=Math.PI
 const [x0,x1,y0,y1]=phone?[12,749,893,1035]:[512,1081,446,496]
 ctx.save()
 ctx.beginPath()
 if(phone)ctx.rect(12,204,737,833)
 else {ctx.moveTo(511,90);ctx.lineTo(797,92);ctx.lineTo(1081,167);ctx.lineTo(1081,497);ctx.lineTo(511,497)}
 ctx.clip()
 // Reflected lamps, with progressively wider wavelets in the foreground.
 ctx.globalCompositeOperation='screen'
 for(const [n,tone] of [[.48,'#ffcb78'],[.67,'#ff8e55'],[.86,'#9772ff'],[.32,'#fea364'],[.94,'#ff9854']]){
  for(let j=0;j<30;j++){
   const phase=t*1.8+j*9+n*20, v=j/30
   const x=x0+(x1-x0)*n+Math.cos(phase*.7)*(3+v*19)
   ctx.globalAlpha=(1+Math.sin(phase))*.2*(1-v*.7)
   ctx.fillStyle=tone
   ctx.fillRect(x,y0+v*(y1-y0)+Math.sin(phase)*1.1,2+v*14,1.25)
  }
 }
 const [tx,ty]=phone?[574,658]:[1004,226]
 const glow=ctx.createRadialGradient(tx,ty,0,tx,ty,20)
 glow.addColorStop(0,'#fffbc4');glow.addColorStop(.2,'#ff5040');glow.addColorStop(1,'#ff292900')
 ctx.globalAlpha=.25+.65*Math.pow(Math.cos(t*1.28),8);ctx.fillStyle=glow;ctx.fillRect(tx-20,ty-20,40,40)
 ctx.globalCompositeOperation='source-over'
 ctx.save()
 const left=phone?382:568, x=left+((t*11+119)%(x1-left+100))-50
 ctx.translate(x,y0+(phone?62:23)+Math.sin(t*1.3)*.9)
 ctx.globalAlpha=Math.max(0,Math.min(1,(x-left)/38,(x1-x)/38))
 ctx.fillStyle='#ffe9af8c'
 for(let k=0;k<7;k++)ctx.fillRect(-34-k*4,3+Math.sin(k*3+t)*1.1,6+k*2,.8)
 ctx.fillStyle='#111629';ctx.beginPath();ctx.moveTo(-24,0);ctx.lineTo(21,0);ctx.lineTo(27,-6);ctx.lineTo(-27,-6);ctx.fill()
 ctx.fillRect(-21,-11,37,6);ctx.fillRect(-13,-15,19,4)
 ctx.shadowColor='#ffb941';ctx.shadowBlur=5;ctx.fillStyle='#fff6c2'
 for(let i=0;i<9;i++)ctx.fillRect(-20+i*4,-10,2.6,3)
 ctx.fillRect(-13,-14,17,2);ctx.fillStyle='#ff6839';ctx.fillRect(17,-8,2,2)
 ctx.shadowBlur=0
 for(let i=0;i<8;i++){ctx.fillStyle='#ffc87160';ctx.fillRect(-14+Math.sin(t*3+i*9)*8,i*2+2,22-i*2,1)}
 ctx.restore()
 if(img?.naturalWidth){
  for(const [u,v,d] of beads){
   const r=.9+d*d*3.8,x=x0+u*(x1-x0),y=(phone?205:116)+(phone?640:302)*((v+t*(.0009+d**7*.028))%1)
   ctx.save();ctx.beginPath();ctx.ellipse(x,y,r,r*1.32,0,0,pi*2);ctx.clip()
   ctx.globalAlpha=.62
   ctx.drawImage(img,x-3*r,y+3*r,6*r,6*r,x-r,y-1.4*r,2*r,2.8*r)
   ctx.fillStyle='#1b152a88';ctx.fillRect(x-r,y-1.4*r,r*2,r*2)
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x-r*.28,y-r*.64,r*.25,0,pi*2);ctx.fill()
   ctx.restore()
  }
 }
 ctx.restore()
}
