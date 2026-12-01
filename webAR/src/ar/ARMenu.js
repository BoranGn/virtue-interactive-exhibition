const arTexts = {
    de: {
        openAR: "In AR entdecken",
        title: "in AR entdecken",
        face: "Larve anprobieren",
        image: "Auf dem Ausstellungsbild entdecken",
        room: "Im Raum platzieren",
        close: "Schliessen",
        back: "← Zurück",
        faceTitle: "Larve anprobieren",
        imageTitle: "Objekt entdecken",
        switchCamera: "Kamera wechseln"
    },
    en: {
        openAR: "Discover in AR",
        title: "Discover in AR",
        face: "Try on mask",
        image: "Discover on the exhibiton image",
        room: "Place it in the room",
        close: "Close",
        back: "← Back",
        faceTitle: "Discover the object",
        switchCamera: "Switch camera",
    }
};

export class ARMenu {
    constructor(arController) {
        this.arController = arController;

        this.languageSelect = document.getElementById("languageSelect");
        this.menu = document.getElementById("ar-menu");
        this.menuTitle = document.getElementById("ar-menu-title");
        this.menuCloseButton = document.getElementById("ar-menu-close-button");
        this.exhibitionARButton = document.getElementById("exhibition-open-ar-button");

        this.faceButton = document.getElementById("ar-menu-face-button");
        this.imageButton = document.getElementById("ar-menu-image-button");
        this.roomButton = document.getElementById("ar-menu-room-button");

        this.faceLabel = document.getElementById("ar-menu-face-label");
        this.imageLabel = document.getElementById("ar-menu-image-label");
        this.roomLabel = document.getElementById("ar-menu-room-label");

        this.faceARTitle = document.getElementById("face-ar-title");
        this.imageARTitle = document.getElementById("image-ar-title");

        this.faceARCloseButton = document.getElementById("face-ar-close-button");
        this.imageARCloseButton = document.getElementById("image-ar-close-button");

        this.switchCameraButton = document.getElementById("switch-camera-button");

        this.bindEvents();
        this.updateLanguage();

    }

}















