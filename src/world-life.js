export function createWildlife(THREE, scene, heightAt) {
  const animals = [];
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xb98b5c, roughness: 0.95 });
  const lightMat = new THREE.MeshStandardMaterial({ color: 0xe4c99d, roughness: 0.95 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x49372a, roughness: 0.95 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x171717 });
  const bodyGeo = new THREE.BoxGeometry(0.72, 0.48, 1.02);
  const headGeo = new THREE.BoxGeometry(0.42, 0.42, 0.42);
  const legGeo = new THREE.BoxGeometry(0.15, 0.42, 0.16);

  function makeAnimal(x, z, variant) {
    const root = new THREE.Group();
    const coat = variant % 2 ? lightMat : bodyMat;
    const body = new THREE.Mesh(bodyGeo, coat);
    body.position.y = 0.72;
    body.castShadow = true;
    root.add(body);

    const head = new THREE.Mesh(headGeo, coat);
    head.position.set(0, 0.91, -0.57);
    head.castShadow = true;
    root.add(head);

    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.2, 0.18), darkMat);
    muzzle.position.set(0, 0.78, -0.82);
    root.add(muzzle);

    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 0.035), eyeMat);
      eye.position.set(side * 0.17, 0.98, -0.78);
      root.add(eye);
    }

    const legs = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(legGeo, darkMat);
      leg.position.set(sx * 0.23, 0.27, sz * 0.31);
      leg.castShadow = true;
      root.add(leg);
      legs.push(leg);
    }

    root.position.set(x, heightAt(x, z) + 0.02, z);
    scene.add(root);
    animals.push({
      root, legs, x, z,
      targetX: x + (Math.random() - 0.5) * 8,
      targetZ: z + (Math.random() - 0.5) * 8,
      speed: 0.45 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
      pause: 1 + Math.random() * 3,
      health: 2, alive: true
    });
  }

  makeAnimal(-5, -3, 0);
  makeAnimal(6, -4, 1);
  makeAnimal(-8, 7, 2);
  makeAnimal(8, 8, 3);

  function update(dt) {
    for (const animal of animals) {
      if (!animal.alive) continue;
      animal.phase += dt * 5;
      const dx = animal.targetX - animal.x;
      const dz = animal.targetZ - animal.z;
      const distance = Math.hypot(dx, dz);

      if (distance < 0.35) {
        animal.pause -= dt;
        if (animal.pause <= 0) {
          animal.targetX = Math.max(-12, Math.min(12, animal.x + (Math.random() - 0.5) * 9));
          animal.targetZ = Math.max(-12, Math.min(12, animal.z + (Math.random() - 0.5) * 9));
          animal.pause = 1 + Math.random() * 4;
        }
      } else {
        const step = Math.min(distance, animal.speed * dt);
        animal.x += (dx / distance) * step;
        animal.z += (dz / distance) * step;
        animal.root.rotation.y = Math.atan2(dx, dz);
        animal.legs.forEach((leg, i) => {
          leg.rotation.x = Math.sin(animal.phase + (i % 2) * Math.PI) * 0.42;
        });
      }

      animal.root.position.set(animal.x, heightAt(animal.x, animal.z) + 0.02, animal.z);
    }
  }

  function huntNearest(player) {
    let target = null, best = 2.6;
    for (const animal of animals) {
      if (!animal.alive) continue;
      const distance = Math.hypot(player.position.x - animal.x, player.position.z - animal.z);
      if (distance < best) { best = distance; target = animal; }
    }
    if (!target) return 'No animal nearby';
    target.health--;
    if (target.health <= 0) {
      target.alive = false;
      target.root.visible = false;
      return 'Animal harvested · +2 meat';
    }
    target.targetX = Math.max(-12, Math.min(12, target.x + (target.x - player.position.x) * 2));
    target.targetZ = Math.max(-12, Math.min(12, target.z + (target.z - player.position.z) * 2));
    target.pause = 0;
    return 'Animal startled · one more hit';
  }

  return { update, huntNearest, count: animals.length };
}
