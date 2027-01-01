// Equirectangular maps from NASA Earth Observatory. No tiles or external
// requests at runtime. Blue Marble (Reto Stöckli, NASA GSFC) and 2016
// Black Marble (Joshua Stevens, Suomi NPP VIIRS / NASA Earth Observatory).
// https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/
// https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/
import day from '../assets/earth/day.jpg'
import night from '../assets/earth/night.webp'
import clouds from '../assets/earth/clouds.webp'

let images
export function loadMaps(){
 return images??=Promise.all([day,night,clouds].map(src=>{
  const img=new Image()
  img.src=src
  return img.decode().then(()=>img)
 })).catch(error=>{ images=null; throw error })
}

const vertex=`#version 300 es
in vec2 xy;
out vec2 point;
void main(){
 point=xy/.88;
 gl_Position=vec4(xy,0.,1.);
}`
const fragment=`#version 300 es
precision highp float;
uniform vec2 view;
uniform sampler2D day, night, clouds;
in vec2 point;
out vec4 outColor;
void main(){
 float r=length(point);
 vec3 sun=normalize(vec3(-.93,.52,.16));
 float rim=clamp(.52+dot(sun.xy,point)*.46,.06,1.);
 if(r>1.){
  float glow=exp(-(r-1.)*42.)*.56+exp(-(r-1.)*145.)*.44;
  outColor=vec4(.16,.61,1.,glow*(rim+.16));
  return;
 }
 vec3 n=vec3(point,sqrt(max(0.,1.-r*r)));
 float s=sin(view.y), c=cos(view.y);
 float lat=asin(clamp(c*n.y+s*n.z,-1.,1.));
 float lon=view.x+atan(n.x,c*n.z-s*n.y);
 vec2 uv=vec2(.5+lon/6.28318531,.5-lat/3.14159265);
 vec3 base=texture(day,uv).rgb;
 vec3 dark=texture(night,uv).rgb;
 float cloud=texture(clouds,uv).r;
 // At the longitude wrap, implicit derivatives can span an entire texture.
 if(abs(dFdx(uv.x))>.5 || abs(dFdy(uv.x))>.5){
  base=textureLod(day,uv,1.).rgb;
  dark=textureLod(night,uv,1.).rgb;
  cloud=textureLod(clouds,uv,1.).r;
 }
 float light=dot(n,sun);
 float daylight=smoothstep(-.27,.43,light);
 float water=smoothstep(.04,.21,base.b-base.r);
 vec3 ground=mix(base*vec3(.82,1.,1.08),vec3(.025,.23,.46)+base*.38,water*.79);
 float spec=pow(max(dot(n,normalize(sun+vec3(0.,0.,1.))),0.),48.)*water;
 ground+=vec3(.66,.87,1.)*spec*.36;
 ground=mix(ground,vec3(.96,.98,1.),cloud*.82);
 ground*=.50+.67*max(0.,light);
 vec3 city=vec3(1.75,1.29,.75)*max(dark.r-.115,0.);
 vec3 shadow=vec3(.009,.034,.096)+dark*vec3(.29,.48,.75)+base*vec3(.045,.086,.119)+city;
 shadow+=vec3(.05,.098,.17)*cloud;
 vec3 color=mix(shadow,ground,daylight);
 float haze=pow(1.-n.z,2.6);
 color+=vec3(.14,.48,.91)*haze*(rim*1.45+.23);
 color+=vec3(.72,.88,1.)*pow(1.-n.z,10.)*(rim+.13);
 outColor=vec4(color,1.);
}`

function gpu(maps){
 const surface=document.createElement('canvas')
 const gl=surface.getContext('webgl2',{antialias:false,depth:false,premultipliedAlpha:false,powerPreference:'low-power'})
 if(!gl)return
 const program=gl.createProgram()
 function shader(type,source){
  const sh=gl.createShader(type)
  gl.shaderSource(sh,source)
  gl.compileShader(sh)
  gl.attachShader(program,sh)
  gl.deleteShader(sh)
 }
 shader(gl.VERTEX_SHADER,vertex)
 shader(gl.FRAGMENT_SHADER,fragment)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  return
 }
 gl.useProgram(program)
 const pos=gl.getAttribLocation(program,'xy')
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 // The globe radius is 44% of the square. Leave space for the atmosphere.
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 gl.enableVertexAttribArray(pos)
 gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
 const view=gl.getUniformLocation(program,'view')
 maps.forEach((image,i)=>{
  gl.activeTexture(gl.TEXTURE0+i)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.uniform1i(gl.getUniformLocation(program,['day','night','clouds'][i]),i)
 })
 return {
  draw(lon,lat,size){
   if(gl.isContextLost())return
   if(surface.width!==size){surface.width=surface.height=size;gl.viewport(0,0,size,size)}
   gl.uniform2f(view,lon,lat)
   gl.drawArrays(gl.TRIANGLES,0,3)
   return surface
  },
  dispose(){gl.getExtension('WEBGL_lose_context')?.loseContext()}
 }
}

// Use the same inverse projection when GPU rendering is unavailable.
// Reduce the number of samples during drags and refine on release.
function software(maps){
 const surface=document.createElement('canvas')
 const ctx=surface.getContext('2d',{willReadFrequently:true})
 surface.width=2048;surface.height=1024
 const [day,night,cloud]=maps.map(img=>{
  ctx.drawImage(img,0,0,2048,1024)
  return ctx.getImageData(0,0,2048,1024).data
 })
 return (lon,lat,size,moving)=>{
  const w=Math.min(size,moving?300:920)
  if(surface.width!==w)surface.width=surface.height=w
  const result=ctx.createImageData(w,w),buf=result.data
  const s=Math.sin(lat),c=Math.cos(lat),k=1024/Math.PI
  for(let j=0;j<w;j++){
   const y=(w/2-j-.5)/(.44*w)
   for(let i=0;i<w;i++){
    const x=(i+.5-w/2)/(.44*w),r=x*x+y*y
    if(r>1)continue
    const z=Math.sqrt(1-r)
    const u=Math.floor(1024+k*(lon+Math.atan2(x,c*z-s*y)))&2047
    const v=Math.min(1023,Math.floor(512-k*Math.asin(c*y+s*z)))
    const t=(v*2048+u)*4,b=(j*w+i)*4
    const light=-.87*x+.48*y+.15*z
    const f=Math.min(1,Math.max(0,(light+.27)/.7))
    const d=f*(.52+.65*Math.max(0,light)),h=(1-z)**2.6*(.9+light*.72)
    const a=cloud[t]*.0032,city=Math.max(0,night[t]-30)
    buf[b]=(day[t]*(1-a)*.79+a*245)*d+(1-f)*(4+night[t]*.3+city*1.7+a*18)+h*75
    buf[b+1]=((day[t+1]+13)*(1-a)+a*250)*d+(1-f)*(11+night[t+1]*.46+city*1.23+a*29)+h*162
    buf[b+2]=((day[t+2]+35)*(1-a)+a*255)*d+(1-f)*(30+night[t+2]*.76+city*.72+a*48)+h*240
    buf[b+3]=255
   }
  }
  ctx.putImageData(result,0,0)
  return surface
 }
}
export function createRenderer(maps){
 const engine=gpu(maps)
 let fallback
 return {
  draw(...args){
   return engine?.draw(...args)??(fallback??=software(maps))(...args)
  },
  dispose(){engine?.dispose()}
 }
}
