import { MediaViewer } from "./viewers/MediaViewer.js";
import { ARController } from "./ar/ARController.js";


import { WelcomePage } from "./ui/WelcomePage.js";
import { FasnachtCharacterQuiz } from "./ui/stations/FasnachtCharacterQuiz.js";
import { MusicStation } from "./ui/stations/MusicStation.js";
import { Explore } from "./ui/stations/Explore.js";


import '@google/model-viewer';
import * as THREE from "three";

THREE.Cache.enabled = false;


const welcomePage = document.getElementById("welcome-page");
const exhibitionPage = document.getElementById("exhibition-page");
const explorePage = document.getElementById("explore-page");


const params = new URLSearchParams(window.location.search);
const station = params.get("station");

welcomePage.hidden = true;
exhibitionPage.hidden = true;
explorePage.hidden = true;


switch (station) {
    case "masks": {
        exhibitionPage.hidden = false;

        document.getElementById("mask-quiz").hidden = false;
        document.getElementById("music-station").hidden = true;

        const exhibitionViewer = new MediaViewer(
            document.getElementById("exhibition-media-container"));

        const arController = new ARController();

        new FasnachtCharacterQuiz(exhibitionViewer, arController);
        break;
    }

    case "archive": {
        explorePage.hidden = false;


        const exploreViewer = new MediaViewer(
            document.getElementById("explore-media-container"));

        new Explore(exploreViewer);
        break;
    }

    case "music": {
        exhibitionPage.hidden = false;

        document.getElementById("mask-quiz").hidden = true;
        document.getElementById("music-station").hidden = false;


        const exhibitionViewer = new MediaViewer(
            document.getElementById("exhibition-media-container"));

        const arController = new ARController();

        new MusicStation(exhibitionViewer, arController);
        break;
    }

    default: {
        welcomePage.hidden = false;

        new WelcomePage();

        break;
    }
}