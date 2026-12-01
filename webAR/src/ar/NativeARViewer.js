export class NativeARViewer {
    constructor(arModel) {
        this.arModel = arModel;
    }

    setModel(modelPath) {
        this.arModel.src = modelPath;
    }

    async activateAR() {
        await this.arModel.activateAR();
    }

    disable(){
        this.arModel.removeAttribute("src");
    }
}

