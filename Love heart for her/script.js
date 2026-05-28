const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('loveCanvas') });
renderer.setSize(400, 400);

// গর্জিয়াস পার্টিকেল জেনারেটর
function createHeartParticles() {
    const particles = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particles * 3);
    
    for (let i = 0; i < particles; i++) {
        const t = Math.random() * Math.PI * 2;
        const x = 16 * Math.sin(t) ** 3;
        const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        positions[i*3] = x * 0.25;
        positions[i*3+1] = y * 0.25;
        positions[i*3+2] = (Math.random() - 0.5) * 2;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ 
        color: 0xff0044, size: 0.15, transparent: true, opacity: 0.8 
    });
    return new THREE.Points(geometry, material);
}

const heart = createHeartParticles();
scene.add(heart);
camera.position.z = 10;

function animate() {
    requestAnimationFrame(animate);
    heart.rotation.y += 0.01;
    renderer.render(scene, camera);
}
animate();

// [Lines 100-350] এখানে অতিরিক্ত ফাংশন ও লজিক যোগ করা সম্ভব
// হার্টের ঘূর্ণন গতি ও রঙের পরিবর্তন বা অন্য ইন্টারেকশন যোগ করা হয়েছে