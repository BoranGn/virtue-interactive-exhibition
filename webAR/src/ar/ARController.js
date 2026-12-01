import { NativeARViewer } from "./NativeARViewer.js";
import { MindARFaceViewer } from "./MindARFaceViewer.js";
import { MindARImageViewer } from "./MindARImageViewer.js";

export class ARController {

    constructor() {
        this.currentObject = null;
        this.context = null;
        this.activeSession = null;
        this.isLoading = false;

        this.allowedModes = {
            face: false,
            image: false,
            room: false
        };

        this.isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

        this.faceARButton = document.getElementById("exhibition-face-ar-button");
        this.imageARButton = document.getElementById("exhibition-image-ar-button");
        this.roomARButton = document.getElementById("exhibition-open-ar-button");
        this.nativeARViewer = new NativeARViewer("ar-model");

        this.faceARViewer = null;
        this.imageARViewer = null;

        this.faceARSection = document.getElementById("face-ar-viewer");

        this.imageARSection = document.getElementById("image-ar-viewer");

        this.faceARContainer = document.getElementById("face-ar-container");

        this.imageARContainer = document.getElementById("image-ar-container");

        this.faceARCloseButton = document.getElementById("face-ar-close-button");

        this.imageARCloseButton = document.getElementById("image-ar-close-button");

        this.faceARSwitchCameraButton = document.getElementById("face-ar-switch-camera-button");

        this.bindEvents();
        this.updateAvailableModes();
    }

    bindEvents() {
        this.faceARButton.addEventListener("click", () => {
            void this.openAR("face");
        });

        this.imageARButton.addEventListener("click", () => {
            void this.openAR("image");
        });

        this.roomARButton.addEventListener("click", () => {
            void this.openAR("room");
        });

        this.faceARCloseButton.addEventListener("click", () => {
            this.closeAR();
        });

        this.imageARCloseButton.addEventListener("click", () => {
            this.closeAR();
        });

        this.faceARSwitchCameraButton.addEventListener("click", () => {
            if (!this.isLoading && this.activeSession?.mode === "face") {
                this.faceARViewer.switchCamera();
            }
        });
    }

    setObject(object, allowedModes, context) {
        if (!this.clearObject()) {
            return false;
        }

        this.currentObject = object;
        this.context = context;

        this.allowedModes = allowedModes;

        if (this.isModeAvailable("room")) {
            this.nativeARViewer.setModel(object.path);
        }

        this.updateAvailableModes();

        return true;
    }

    isModeAvailable(mode) {
        if (this.currentObject?.type !== "SOURCE:MESH") {
            return false;
        }

        if (mode === "room" && !this.isIOS) {
            return false;
        }

        return this.allowedModes[mode] === true;
    }

    updateAvailableModes() {
        this.faceARButton.hidden = !this.isModeAvailable("face");

        this.imageARButton.hidden = !this.isModeAvailable("image");

        this.roomARButton.hidden = !this.isModeAvailable("room");
    }

    getMindARViewer(mode) {
        switch (mode) {
            case "face":
                if (this.faceARViewer === null) {
                    this.faceARViewer = new MindARFaceViewer(this.faceARContainer);
                }
                return this.faceARViewer;

            case "image":
                if (this.imageARViewer === null) {
                    this.imageARViewer = new MindARImageViewer(this.imageARContainer);
                }
                return this.imageARViewer;

            default:
                throw new Error("Unsupported AR mode:" + mode);
        }
    }

    async openAR(mode) {
        if (this.isLoading || this.activeSession || !this.isModeAvailable(mode)) {
            return;
        }

        this.isLoading = true;

        try {
            if (mode === "room") {
                await this.nativeARViewer.activateAR();
                return;
            }

            const viewer = this.getMindARViewer(mode);

            let section;
            let closeButton;

            if (mode === "face") {
                section = this.faceARSection;
                closeButton = this.faceARCloseButton;
            } else {
                section = this.imageARSection;
                closeButton = this.imageARCloseButton;
            }

            this.activeSession = {
                mode: mode,
                viewer: viewer,
                section: section,
                closeButton: closeButton,
                context: this.context
            };

            closeButton.disabled = true;

            this.context.mediaViewer.pause();

            this.context.viewerSection.hidden = true;
            section.hidden = false;

            if (mode === "face") {
                await viewer.start(
                    this.currentObject.path,
                    this.currentObject.faceAR
                );
            } else {
                await viewer.start(
                    this.currentObject.path
                );
            }

        } catch (error) {
            console.error("Could not start AR", error);

            this.endSession();

            const language = document.getElementById("language-select").value;

            alert(language === "de" ? "AR konnte nicht gestartet werden." : "Could not start AR.");

        } finally {
            this.isLoading = false;

            if (this.activeSession) {
                this.activeSession.closeButton.disabled = false;
            }
        }
    }

    closeAR() {
        if (this.isLoading) {
            return;
        }

        this.endSession();
    }

    endSession() {
        if (!this.activeSession) {
            return;
        }

        const { viewer, section, closeButton, context } = this.activeSession;

        try {
            viewer.stop();

        } catch (error) {
            console.error("Could not stop AR:", error);

        } finally {
            section.hidden = true;
            closeButton.disabled = false;

            context.viewerSection.hidden = false;
            this.activeSession = null;

            context.mediaViewer.resume();
        }
    }

    clearObject() {
        if (this.isLoading) {
            return false;
        }

        this.endSession();

        this.currentObject = null;
        this.context = null;

        this.nativeARViewer.disable();

        this.updateAvailableModes();

        return true;
    }
}