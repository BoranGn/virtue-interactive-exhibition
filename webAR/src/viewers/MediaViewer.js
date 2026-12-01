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
        switch (media.type) {
            case "SOURCE:MESH":

                if (this.modelViewer===null) {
                    this.modelViewer = new ModelViewer(this.viewer);
                }

                this.viewer.replaceChildren(this.modelViewer.renderer.domElement);

                this.modelViewer.resize();

                await this.modelViewer.showScene(media.path);

                this.resumeModel();
                break;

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
}