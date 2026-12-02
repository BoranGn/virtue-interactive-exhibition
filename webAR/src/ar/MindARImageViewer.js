import * as THREE from "three";
import {MindARThree} from "mind-ar/dist/mindar-image-three.prod.js";
import {disposeModel, loadModel} from "../utils/ModelUtils.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";

export class MindARImageViewer {
    constructor(container) {
        this.container = container;
        this.mindar = null;
        this.model = null;
        this.environmentTarget = null;
        this.anchor = null;
        this.rotationGroup = null;
    }

    async start(modelPath, imageARSettings) {
        this.container.classList.add("is-loading");
        try {

            if (this.mindar === null) {
                this.mindar = new MindARThree({
                    container: this.container,
                    imageTargetSrc: imageARSettings.targetPath,
                    uiScanning: "no",
                    filterMinCF: 0.0003,
                    filterBeta: 0,
                    warmupTolerance: 10,
                    missTolerance: 15
                });

                const {renderer, scene} = this.mindar;

                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 0.8;

                const pmremGenerator = new THREE.PMREMGenerator(renderer);
                const roomEnvironment = new RoomEnvironment();

                this.environmentTarget = pmremGenerator.fromScene(roomEnvironment);

                scene.environment = this.environmentTarget.texture;
                scene.environmentIntensity = 0.6;

                roomEnvironment.dispose();
                pmremGenerator.dispose();

                this.anchor = this.mindar.addAnchor(0);
            }

            this.mindar.imageTargetSrc = imageARSettings.targetPath;

            const {renderer, scene, camera} = this.mindar;

            this.model = await loadModel(modelPath);

            const modelGroup = this.scaleModel(this.model);

            this.rotationGroup = new THREE.Group();

            this.rotationGroup.add(modelGroup);
            this.anchor.group.add(this.rotationGroup);

            await this.mindar.start();

            const startTime = performance.now();

            renderer.render(scene, camera);

            renderer.setAnimationLoop(() => {
                const elapsedTime = (performance.now() - startTime) / 1000;
                this.rotationGroup.rotation.z = elapsedTime * 0.5;
                renderer.render(scene, camera);
            });

        }finally
            {
                this.container.classList.remove("is-loading");
            }
        }



    scaleModel(model) {
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());

        const targetWidth = 0.21;

        const scaleFactor = 1 / targetWidth;

        model.position.sub(center);

        const modelGroup = new THREE.Group();

        modelGroup.add(model);
        modelGroup.scale.setScalar(scaleFactor);
        modelGroup.rotation.x = THREE.MathUtils.degToRad(85);

        const rotatedBox = new THREE.Box3().setFromObject(modelGroup);

        const hoverHeight = 0.08;

        modelGroup.position.z = -rotatedBox.min.z + hoverHeight / targetWidth;
        return modelGroup;
    }


    stop() {
        if (!this.mindar) {
            return;
        }
        const {renderer, scene, video} = this.mindar;
        renderer.setAnimationLoop(null);

        try {
            if (video && video.srcObject) {
                this.mindar.stop();
            }
        } finally {
            if (this.rotationGroup !== null) {
                disposeModel(this.rotationGroup, scene.environment);
                this.rotationGroup = null;
            }


            this.model = null;

            this.anchor.group.visible = false;
            this.anchor.visible = false;

            renderer.clear();

            this.container.classList.remove("is-loading");

        }
    }
}