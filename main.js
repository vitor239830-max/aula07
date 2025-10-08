import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function main() {
  const canvas = document.querySelector('#c');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  const scene = new THREE.Scene();

  // --- Skybox com CubeTextureLoader ---
  const cubeLoader = new THREE.CubeTextureLoader();
  const skybox = cubeLoader.load([
    'pos-x.png', // direita
    'neg-x.png', // esquerda
    'pos-y.png', // cima
    'neg-y.png', // baixo
    'pos-z.png', // frente
    'neg-z.png'  // trás
  ]);
  scene.background = skybox;

  // --- Câmera ---
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 3;

  // --- Controles Orbitais ---
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; // Adiciona suavidade nos controles
  controls.dampingFactor = 0.25;
  controls.screenSpacePanning = false; // Impede que a câmera faça panning para fora da tela
  controls.update();

  // --- Cubo de teste ---
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({ color: 0xff8844 });
  const cube = new THREE.Mesh(geometry, material);
  scene.add(cube);

  // --- Luz ---
  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(5, 5, 5);
  scene.add(light);

  // --- Função de animação ---
  function animate() {
    requestAnimationFrame(animate);

    // Rotaciona o cubo
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    controls.update(); // Atualiza os controles

    // Renderiza a cena
    renderer.render(scene, camera);
  }

  animate(); // Chama a animação
}

// Chama a função principal para iniciar o cenário
main();
