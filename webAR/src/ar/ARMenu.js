const arTexts = {
    de: {
        openAR: "In AR entdecken",
        title: "In AR entdecken",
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
        face: "Try on a mask",
        image: "Discover on the exhibition image",
        room: "Place in your surroundings",
        close: "Close",
        back: "← Back",
        faceTitle: "Try on a mask",
        imageTitle: "Discover the object",
        switchCamera: "Switch camera",
    }
};

export class ARMenu {
    constructor(arController) {
        this.arController = arController;

        this.languageSelect = document.getElementById("language-select");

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

        this.switchCameraButton = document.getElementById("face-ar-switch-camera-button");

        this.bindEvents();
        this.updateLanguage();

    }
    bindEvents() {
        this.exhibitionARButton.addEventListener("click", () => {
            this.open();
        });

        this.menuCloseButton.addEventListener("click", () => {
            this.close();
        });

        this.faceButton.addEventListener("click", () => {
            this.selectMode("face");
        });

        this.imageButton.addEventListener("click", () => {
            this.selectMode("image");
        });

        this.roomButton.addEventListener("click", () => {
            this.selectMode("room");
        });

        this.languageSelect.addEventListener("change", () => {
            this.updateLanguage();
        });
    }

    open() {
        if (!this.menu.open) {
            this.menu.showModal();
        }
    }

    close() {
        this.menu.close();
    }

    selectMode(mode) {
        this.close();
        void this.arController.openAR(mode);
    }

    updateAvailableModes(availableModes) {
        this.faceButton.hidden = !availableModes.face;
        this.imageButton.hidden = !availableModes.image;
        this.roomButton.hidden = !availableModes.room;

        const hasAvailableModes = availableModes.face || availableModes.image || availableModes.room;

        this.exhibitionARButton.hidden = !hasAvailableModes;

        if (!hasAvailableModes) {
            this.close();
        }
    }

    updateLanguage() {
        const language = this.languageSelect.value;
        const texts = arTexts[language];

        this.menuTitle.textContent = texts.title;
        this.exhibitionARButton.textContent = texts.openAR;

        this.faceLabel.textContent = texts.face;
        this.imageLabel.textContent = texts.image;
        this.roomLabel.textContent = texts.room;

        this.menuCloseButton.setAttribute("aria-label", texts.close);

        this.faceARTitle.textContent = texts.faceTitle;
        this.imageARTitle.textContent = texts.imageTitle;

        this.faceARCloseButton.textContent = texts.back;
        this.imageARCloseButton.textContent = texts.back;

        this.switchCameraButton.setAttribute("aria-label", texts.switchCamera);
    }


}















