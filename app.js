import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

const loading = document.querySelector('#loading');
window.addEventListener('load',()=>setTimeout(()=>{loading.style.opacity='0';setTimeout(()=>loading.remove(),550)},350));
const toastEl=document.querySelector('#toast');
function toast(msg){toastEl.textContent=msg;toastEl.classList.add('show');setTimeout(()=>toastEl.classList.remove('show'),2200)}
document.querySelector('#profileBtn').addEventListener('click',()=>toast('訪客模式：正式帳號系統將於下一階段加入。'));
document.querySelector('#enterBtn').addEventListener('click',()=>document.querySelector('#create').scrollIntoView({behavior:'smooth'}));
const game=document.querySelector('#game');
let scene,camera,renderer,player,clock,started=false,buildMode=false,blocks=[],keys={},yaw=0,pitch=0,velocityY=0,grounded=true;
function mat(color,roughness=.8){return new THREE.MeshStandardMaterial({color,roughness})}
function addBlock(x,y,z,color=0x4b82a9){const mesh=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),mat(color));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);blocks.push(mesh);return mesh}
function init(){
 scene=new THREE.Scene();scene.background=new THREE.Color(0x101b34);scene.fog=new THREE.Fog(0x101b34,18,55);
 camera=new THREE.PerspectiveCamera(70,game.clientWidth/game.clientHeight,.1,100);camera.position.set(0,2,6);
 renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(game.clientWidth,game.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;game.prepend(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0x9bcfff,0x26334d,2));
 const sun=new THREE.DirectionalLight(0xb6e8ff,2.5);sun.position.set(-6,12,7);sun.castShadow=true;scene.add(sun);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),mat(0x172b45));floor.rotation.x=-Math.PI/2;floor.position.y=-.03;floor.receiveShadow=true;scene.add(floor);
 const grid=new THREE.GridHelper(100,100,0x3e7296,0x29425e);grid.position.y=.005;scene.add(grid);
 // Floating island platforms and luminous landmarks
 for(let x=-5;x<=5;x+=2)for(let z=-5;z<=5;z+=2){if(Math.random()>.72)addBlock(x,.5,z,0x244d70)}
 const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(1.2,0),new THREE.MeshStandardMaterial({color:0x54dfff,emissive:0x12628c,emissiveIntensity:1.5,metalness:.25,roughness:.2}));crystal.position.set(0,2.7,-7);scene.add(crystal);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2,.045,8,80),new THREE.MeshBasicMaterial({color:0x65dfff}));ring.position.set(0,2.7,-7);ring.rotation.x=Math.PI/2.7;scene.add(ring);
 for(let i=0;i<28;i++){const star=new THREE.Mesh(new THREE.SphereGeometry(.035,6,6),new THREE.MeshBasicMaterial({color:0x9ceaff}));star.position.set((Math.random()-.5)*48,Math.random()*17+2,(Math.random()-.5)*48);scene.add(star)}
 player=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(.65,1,.42),mat(0x55d8ef));body.position.y=.8;body.castShadow=true;player.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.28,16,12),mat(0xc6f6ff));head.position.y=1.48;player.add(head);const visor=new THREE.Mesh(new THREE.BoxGeometry(.35,.09,.05),new THREE.MeshBasicMaterial({color:0x15274b}));visor.position.set(0,1.5,-.25);player.add(visor);player.position.set(0,0,4);scene.add(player);
 clock=new THREE.Clock();window.addEventListener('resize',resize);animate();
}
function resize(){if(!renderer)return;camera.aspect=game.clientWidth/game.clientHeight;camera.updateProjectionMatrix();renderer.setSize(game.clientWidth,game.clientHeight)}
function animate(){requestAnimationFrame(animate);if(!renderer)return;const dt=Math.min(clock.getDelta(),.04);if(started){const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));const move=new THREE.Vector3();if(keys.KeyW)move.add(forward);if(keys.KeyS)move.sub(forward);if(keys.KeyD)move.add(right);if(keys.KeyA)move.sub(right);if(move.lengthSq())move.normalize().multiplyScalar(5*dt);player.position.add(move);player.position.x=THREE.MathUtils.clamp(player.position.x,-20,20);player.position.z=THREE.MathUtils.clamp(player.position.z,-20,20);velocityY-=14*dt;player.position.y+=velocityY*dt;if(player.position.y<=0){player.position.y=0;velocityY=0;grounded=true}player.rotation.y=yaw;const offset=new THREE.Vector3(Math.sin(yaw)*6,3.1,Math.cos(yaw)*6);camera.position.lerp(player.position.clone().add(offset),.12);camera.lookAt(player.position.clone().add(new THREE.Vector3(0,1,0)));}else{camera.position.x=Math.sin(performance.now()*.00015)*.3;camera.lookAt(0,1,-2)}renderer.render(scene,camera)}
function start(){if(started)return;started=true;document.querySelector('#gameHint').style.display='none';toast('世界已載入！點擊遊戲畫面以控制視角。');game.requestPointerLock?.()}
document.querySelector('#startGame').addEventListener('click',()=>{if(!renderer)init();start()});
document.querySelector('#enterBtn').addEventListener('click',()=>{if(!renderer)init()});
game.addEventListener('click',()=>{if(started&&!buildMode)game.requestPointerLock?.()});
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===game){yaw-=e.movementX*.0025;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0015,-.4,.4)}});
document.addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='Space'&&grounded&&started){velocityY=7;grounded=false}if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()});
document.addEventListener('keyup',e=>keys[e.code]=false);
document.querySelector('#buildBtn').addEventListener('click',()=>{buildMode=!buildMode;document.querySelector('#buildBtn').classList.toggle('selected',buildMode);document.querySelector('#modeLabel').textContent=buildMode?'建造模式':'探索模式';toast(buildMode?'建造模式已開啟':'已返回探索模式')});
document.querySelector('#addBlock').addEventListener('click',()=>{if(!renderer)init();const p=player?player.position:new THREE.Vector3();const x=Math.round(p.x-Math.sin(yaw)*3),z=Math.round(p.z-Math.cos(yaw)*3);addBlock(x,.5,z,0x5adcf2);toast('已放置一個能量方塊！')});
document.querySelector('#removeBlock').addEventListener('click',()=>{if(!blocks.length){toast('目前沒有可移除的方塊');return}const b=blocks.pop();scene.remove(b);b.geometry.dispose();b.material.dispose();toast('已移除最近放置的方塊')});
document.querySelector('#fullscreenBtn').addEventListener('click',()=>{if(game.requestFullscreen)game.requestFullscreen()});
