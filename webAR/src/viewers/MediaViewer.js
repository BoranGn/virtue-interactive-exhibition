import { ModelViewer } from "./ModelViewer.js";
import { showImage } from "./ImageViewer.js";
import { showVideo } from "./VideoViewer.js";
import { showAudio } from "./AudioViewer.js";

export class MediaViewer{

    constructor(viewer){
        this.viewer = viewer;
        this.modelViewer = null;
    }

    async displayMedia( media) {

        this.clearModel();

        switch (media.type) {
            case "SOURCE:MESH":
                this.viewer.classList.add("is-loading");


                if (this.modelViewer===null) {
                    this.modelViewer = new ModelViewer(this.viewer);
                }

                this.viewer.replaceChildren(this.modelViewer.renderer.domElement);

                this.modelViewer.resize();

                const loaded = await this.modelViewer.showScene(media.path);

                if (loaded) {
                    this.modelViewer.sceneManager.renderScene();
                    this.resumeModel();

                    this.viewer.classList.remove("is-loading");
                }

                return loaded;

            case "SOURCE:IMAGE":
                showImage(this.viewer, media.path);
                break;

            case "SOURCE:VIDEO":
                showVideo(this.viewer, media.path);
                break;
            case "SOURCE:AUDIO":
                showAudio(this.viewer, media.path);
                break;
            default:
                throw new Error(`Unsupported media type: ${media.type}`);
        }
        return true;
    }
    pauseModel() {
        if (this.modelViewer !== null) {
            this.modelViewer.stopAnimation();
        }
    }

    resumeModel() {
        if (this.modelViewer !== null) {
            this.modelViewer.animate();
        }
    }

    clearModel() {
        if (this.modelViewer !== null) {
            this.modelViewer.disposeScene();
        }
    }
}