export function createEnemies(THREE, scene, heightAt) {
  const enemies = [];
  const bodyMat = new THREE.MeshStandardMaterial({color:0x34243f, roughness:.8});
  const eyeMat = new THREE.MeshStandardMaterial({color:0xff554f, emissive:0x9d1717, emissiveIntensity:1.4});
  const geo = new THREE.BoxGeometry(1,1,1);
  for (const [x,z] of [[-8,-7],[8,7],[4,4]]) {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(.72,.9,.48),bodyMat);
    body.position.y=.72; group.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(.56,.5,.5),bodyMat);
    head.position.set(0,1.38,0); group.add(head);
    for (const side of [-1,1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(.12,.12,.06),eyeMat);
      eye.position.set(side*.15,1.43,.27); group.add(eye);
    }
    group.position.set(x,heightAt(x,z)+.05,z);
    group.visible=false;
    scene.add(group);
    enemies.push({group,hp:3,x,z,attackWait:0,alive:true});
  }
  function update(dt, player, isNight, onDamage) {
    let nearby=0;
    for (const e of enemies) {
      if (!e.alive) continue;
      e.group.visible=isNight;
      if (!isNight) continue;
      const dx=player.position.x-e.x, dz=player.position.z-e.z;
      const dist=Math.hypot(dx,dz);
      if (dist<12) {
        nearby++;
        if (dist>1.15) {
          const step=Math.min(dist-1.05,dt*1.05);
          e.x+=dx/dist*step; e.z+=dz/dist*step;
          e.group.position.x=e.x; e.group.position.z=e.z;
          e.group.position.y=heightAt(e.x,e.z)+.05;
          e.group.rotation.y=Math.atan2(dx,dz);
        } else {
          e.attackWait-=dt;
          if (e.attackWait<=0) { onDamage(7); e.attackWait=1.7; }
        }
      }
    }
    return nearby;
  }
  function hitNearest(player) {
    let target=null, best=2.7;
    for (const e of enemies) {
      if (!e.alive || !e.group.visible) continue;
      const d=Math.hypot(player.position.x-e.x,player.position.z-e.z);
      if (d<best) {best=d;target=e;}
    }
    if (!target) return 'No enemy in range';
    target.hp--;
    target.group.scale.setScalar(target.hp/3*.18+.82);
    if (target.hp<=0) {
      target.alive=false; target.group.visible=false;
      return 'Creature defeated · +1 fiber';
    }
    return 'Hit! Creature strength: '+target.hp+'/3';
  }
  return {update,hitNearest};
}
