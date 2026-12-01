import * as THREE from "three/addons/loaders/GLTFLoader.js";

const loader = new THREE.GLTFLoader();

 export async function loadModel(path){
    const gltf = await loader.loadAsync(path)

     return gltf.scene;
    }

export function disposeModel(model, environmentMap = null) {
    model.removeFromParent();

    model.traverse((object) => {
        if (!object.isMesh) {
            return;
        }

        object.geometry.dispose();

        let materials;

        if (Array.isArray(object.material)) {
            materials = object.material;
        } else {
            materials = [object.material];
        }

        for (const material of materials) {
            for (const value of Object.values(material)) {
                if (value && value.isTexture && value !== environmentMap) {
                    value.dispose();
                }
            }

            material.dispose();
        }
    });
}