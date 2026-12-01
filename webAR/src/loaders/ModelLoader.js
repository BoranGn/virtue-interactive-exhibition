import * as THREE from "three/addons/loaders/GLTFLoader.js";

const loader = new THREE.GLTFLoader();

 export async function loadModel(path){
    const gltf = await loader.loadAsync(path)

     return gltf.scene;
    }

