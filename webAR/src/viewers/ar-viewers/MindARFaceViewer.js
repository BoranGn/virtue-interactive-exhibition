import * as THREE from "three";
import { MindARThree } from "mind-ar/dist/mindar-face-three.prod.js";
import { loadModel } from "../../loaders/ModelLoader.js";

export class MindARFaceViewer {
    constructor(container) {
        this.container = container;
        this.mindar = null;
        this.model = null;
    }

    async start(modelPath) {

        alert(
            "Secure context: " + window.isSecureContext +
            "\nMediaDevices: " + !!navigator.mediaDevices
        );
        this.mindar = new MindARThree({
            container: this.container
        });

        const { renderer, scene, camera } = this.mindar;

        const light = new THREE.HemisphereLight(
            0xffffff,
            0xbbbbff,
            2
        );

        scene.add(light);

        const anchor = this.mindar.addAnchor(168);

        this.model = await loadModel(modelPath);

        this.scaleModel(this.model);

        anchor.group.add(this.model);

        await this.mindar.start();

        renderer.setAnimationLoop(() => {
            renderer.render(scene, camera);
        });
    }

    scaleModel(model) {
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const targetWidth = 1.2;
        const scaleFactor = targetWidth / size.x;

        model.scale.multiplyScalar(scaleFactor);

        model.position.sub(
            center.multiplyScalar(scaleFactor)
        );

        model.position.z += 0.3;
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
        this.mindar.renderer.dispose();

        this.container.replaceChildren();

        this.mindar = null;
        this.model = null;
    }
}