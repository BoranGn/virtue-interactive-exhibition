import { fasnachtMusicStyles } from "../../data/FasnachtMusicStyles.js";
import { fasnachtInstruments } from "../../data/FasnachtInstruments.js";

const musicTexts = {
    de: {
        title: "D’Kläng vo de Fasnacht",
        instructions: "Entdecke die Musik der Basler Fasnacht.",
        musicStyles: "Musikstile entdecken",
        instruments: "Instrumente der Cliquenmusik",
        audioSample:"Hörbeispiel",
        listen: "Anhören",
        viewInstrument: "Instrument ansehen",
        previous: "← Zurück",
        viewerHint: "Tippe auf das Instrument, um mehr zu erfahren.",
        pause: "Pause"
    },
    en: {
        title: "Sounds of Fasnacht",
        instructions: "Discover the music of Basler Fasnacht.",
        musicStyles: "Discover music styles",
        instruments: "Instruments of traditional clique music",
        audioSample: "Audio sample",
        listen: "Listen",
        viewInstrument: "View instrument",
        previous: "← Back",
        viewerHint: "Tap the instrument to learn more.",
        pause: "Pause"
    }
};

export class MusicStation {
    constructor(mediaViewer, arController) {
        this.mediaViewer = mediaViewer;
        this.arController = arController;

        this.languageSelect = document.getElementById("language-select");

        this.musicContainer = document.getElementById("music-station");
        this.musicTitle = document.getElementById("music-title");
        this.musicInstructions = document.getElementById("music-instructions");


        this.musicStylesTitle = document.getElementById("music-styles-title");
        this.musicInstrumentsTitle = document.getElementById("music-instruments-title");

        this.cliqueTitle = document.getElementById("clique-title");
        this.cliqueDescription = document.getElementById("clique-description");
        this.cliqueListenButton = document.getElementById("clique-listen-button");

        this.guggenTitle = document.getElementById("guggen-title");
        this.guggenDescription = document.getElementById("guggen-description");
        this.guggenListenButton = document.getElementById("guggen-listen-button");

        this.piccoloTitle = document.getElementById("piccolo-title");
        this.piccoloDescription = document.getElementById("piccolo-description");
        this.piccoloListenButton = document.getElementById("piccolo-listen-button");
        this.piccoloViewButton = document.getElementById("piccolo-view-button");

        this.drumTitle = document.getElementById("drum-title");
        this.drumDescription = document.getElementById("drum-description");
        this.drumListenButton = document.getElementById("drum-listen-button");
        this.drumViewButton = document.getElementById("drum-view-button");

        this.viewerSection = document.getElementById("exhibition-viewer");
        this.viewerContainer = document.getElementById("exhibition-media-container");
        this.objectTitle = document.getElementById("exhibition-object-title");
        this.objectDescription = document.getElementById("exhibition-object-description");

        this.previousButton = document.getElementById("exhibition-previous-button");

        this.viewerHint = document.getElementById("exhibition-viewer-hint");
        this.viewerHintText = document.querySelector(".viewer-hint-text");
        this.viewerAudioButton = document.getElementById("exhibition-next-button");

        this.currentIndex = 0;
        this.currentView = "music";
        this.isLoading = false;

        this.audioPlayer = new Audio();
        this.currentAudioId = null;

        this.languageSelect.addEventListener("change", () => {
            this.updateLanguage();
        });

        this.cliqueListenButton.addEventListener("click", () => {
            void this.toggleAudio(fasnachtMusicStyles[0]);
        });

        this.guggenListenButton.addEventListener("click", () => {
            void this.toggleAudio(fasnachtMusicStyles[1]);
        });

        this.piccoloListenButton.addEventListener("click", () => {
            void this.toggleAudio(fasnachtInstruments[1]);
        });

        this.drumListenButton.addEventListener("click", () => {
            void this.toggleAudio(fasnachtInstruments[0]);
        });

        this.piccoloViewButton.addEventListener("click", () => {
            void this.showInstrument(1);
        });

        this.drumViewButton.addEventListener("click", () => {
            void this.showInstrument(0);
        });

        this.viewerAudioButton.addEventListener("click", () => {
            void this.toggleAudio(fasnachtInstruments[this.currentIndex]);
        });

        this.previousButton.addEventListener("click", () => {
            this.showMusicStation();
        });


        this.objectDescription.addEventListener("pointerup", () => {
            this.showDescription();
        });

        this.viewerContainer.addEventListener("model-tap", () => {
            if (this.currentView === "viewer") {
                this.showDescription();
            }
        });

        this.audioPlayer.addEventListener("play", () => {
            this.updateAudioButtons();
        });

        this.audioPlayer.addEventListener("pause", () => {
            this.updateAudioButtons();
        });

        this.audioPlayer.addEventListener("ended", () => {
            this.stopAudio();
        });

        this.viewerSection.hidden = true;
        this.musicContainer.hidden = false;
        this.viewerAudioButton.hidden = true;

        this.updateLanguage();
    }

    updateLanguage() {
        const language = this.languageSelect.value;
        const texts = musicTexts[language];

        const clique = fasnachtMusicStyles[0].translations[language];
        const guggen = fasnachtMusicStyles[1].translations[language];

        const piccolo = fasnachtInstruments[1].translations[language];
        const drum = fasnachtInstruments[0].translations[language];

        this.musicTitle.textContent = texts.title;
        this.musicInstructions.textContent = texts.instructions;

        this.musicStylesTitle.textContent = texts.musicStyles;
        this.musicInstrumentsTitle.textContent = texts.instruments;

        this.cliqueTitle.textContent = clique.name;
        this.cliqueDescription.textContent = clique.description;

        this.guggenTitle.textContent = guggen.name;
        this.guggenDescription.textContent = guggen.description;

        this.piccoloTitle.textContent = piccolo.name;
        this.piccoloDescription.textContent = piccolo.description;

        this.drumTitle.textContent = drum.name;
        this.drumDescription.textContent = drum.description;

        this.piccoloViewButton.textContent = texts.viewInstrument;
        this.drumViewButton.textContent = texts.viewInstrument;

        this.previousButton.textContent = texts.previous;

        if (this.viewerHintText) {
            this.viewerHintText.textContent = texts.viewerHint;
        }

        if (this.currentView === "viewer") {
            this.updateInstrumentInformation();
        }

        this.updateAudioButtons();
    }

    async toggleAudio(item) {

        if (!item.audio?.path) {
            return;
        }

        if (
            this.currentAudioId === item.id &&
            !this.audioPlayer.paused
        ) {
            this.audioPlayer.pause();
            return;
        }

        if (this.currentAudioId !== item.id) {
            this.audioPlayer.pause();
            this.audioPlayer.src = item.audio.path;
            this.currentAudioId = item.id;
        }

        try {
            await this.audioPlayer.play();
        } catch (error) {
            if (error.name === "AbortError") {
                return;
            }

            console.error("Could not play audio:", error);

            if (this.currentAudioId === item.id) {
                this.stopAudio();
            }
        }
    }

    updateAudioButtons() {
        const texts = musicTexts[this.languageSelect.value] ?? musicTexts.de;

        const isPlaying = (item) => {
            return this.currentAudioId === item.id &&
                !this.audioPlayer.paused;
        };
        this.cliqueListenButton.textContent =
            isPlaying(fasnachtMusicStyles[0])
                ? texts.pause : texts.audioSample;

        this.guggenListenButton.textContent =
            isPlaying(fasnachtMusicStyles[1])
                ? texts.pause : texts.audioSample;

        this.piccoloListenButton.textContent =
            isPlaying(fasnachtInstruments[1])
                ? texts.pause : texts.listen;

        this.drumListenButton.textContent =
            isPlaying(fasnachtInstruments[0])
                ? texts.pause : texts.listen;

        this.viewerAudioButton.textContent =
            isPlaying(fasnachtInstruments[this.currentIndex])
                ? texts.pause : texts.listen;
    }

    stopAudio() {
        this.audioPlayer.pause();
        this.audioPlayer.currentTime = 0;
        this.currentAudioId = null;

        this.updateAudioButtons();
    }

    async showInstrument(index) {
        if (this.isLoading) {
            return;
        }

        if (!this.arController.clearObject()) {
            return;
        }

        const instrument = fasnachtInstruments[index];

        this.isLoading = true;

        if (this.currentAudioId !== instrument.id) {
            this.stopAudio();
        }

        this.currentIndex = index;
        this.currentView = "viewer";

        this.musicContainer.hidden = true;
        this.viewerSection.hidden = false;

        this.objectDescription.hidden = true;
        this.viewerHint.hidden = false;
        this.viewerAudioButton.hidden = !instrument.audio?.path;

        this.updateInstrumentInformation();

        try {
            const loaded = await this.mediaViewer.displayMedia(instrument);
            if (!loaded) {
                return;
            }

            if (this.currentView !== "viewer") {
                return;
            }

            this.arController.setObject(
                instrument,
                {
                    face: false,
                    image: true,
                    room: true
                },
                {
                    mediaViewer: this.mediaViewer,
                    viewerSection: this.viewerSection
                }
            );
        } catch (error) {
            console.error("Could not display instrument:", error);
        } finally {
            this.isLoading = false;
        }
    }

    updateInstrumentInformation() {
        const instrument = fasnachtInstruments[this.currentIndex];
        const language = this.languageSelect.value;

        this.objectTitle.textContent =
            instrument.translations[language].name;

        this.objectDescription.textContent =
            instrument.translations[language].description;

        this.updateAudioButtons();
    }

    showDescription() {
        this.objectDescription.hidden = !this.objectDescription.hidden;
        this.viewerHint.hidden = !this.objectDescription.hidden;
    }

    showMusicStation() {
        if (!this.arController.clearObject()) {
            return;
        }
        this.stopAudio();
        this.mediaViewer.clearModel();

        this.currentView = "music";

        this.viewerSection.hidden = true;
        this.musicContainer.hidden = false;

        this.viewerHint.hidden = true;
        this.viewerAudioButton.hidden = true;
    }
}
