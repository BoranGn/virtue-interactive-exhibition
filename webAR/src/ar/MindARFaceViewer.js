import * as THREE from "three";
import { MindARThree } from "mind-ar/dist/mindar-face-three.prod.js";
import { loadModel } from "../loaders/ModelLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export class MindARFaceViewer {
    constructor(container) {
        this.container = container;
        this.mindar = null;
        this.model = null;
    }

    async start(modelPath, faceARSettings = {}) {

        alert(
            "Secure context: " + window.isSecureContext +
            "\nMediaDevices: " + !!navigator.mediaDevices
        );
        this.mindar = new MindARThree({
            container: this.container
        });

        const { renderer, scene, camera } = this.mindar;

        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.6;

        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        const roomEnvironment = new RoomEnvironment();

        this.environmentTarget = pmremGenerator.fromScene(roomEnvironment);

        scene.environment = this.environmentTarget.texture;
        scene.environmentIntensity = 0.5;

        roomEnvironment.dispose();
        pmremGenerator.dispose();

        const anchor = this.mindar.addAnchor(168);

        this.model = await loadModel(modelPath);

        this.scaleModel(this.model,faceARSettings);

        anchor.group.add(this.model);

        await this.mindar.start();

        renderer.setAnimationLoop(() => {
            renderer.render(scene, camera);
        });
    }

    scaleModel(model,faceARSettings) {
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const targetWidth = faceARSettings.targetWidth ?? 1.2;
        const scaleFactor = targetWidth / size.x;

        model.scale.multiplyScalar(scaleFactor);

        model.position.sub(
            center.multiplyScalar(scaleFactor)
        );

        model.position.x += faceARSettings.offsetX ?? 0;
        model.position.y += faceARSettings.offsetY ?? 0;
        model.position.z += faceARSettings.offsetZ ?? 0.3;
    }
    switchCamera() {
        if (!this.mindar) {
            return;
        }

        this.mindar.switchCamera();
    }

    stop() {
        if (!this.mindar) {
            return;
        }

        this.mindar.renderer.setAnimationLoop(null);
        this.mindar.stop();

        this.mindar.scene.environment = null;
        this.environmentTarget?.dispose();
        this.environmentTarget = null;

        this.mindar.renderer.dispose();

        this.container.replaceChildren();

        this.mindar = null;
        this.model = null;
    }
}