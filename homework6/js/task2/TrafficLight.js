import { LightColor } from "./LightColor.js";
export class TrafficLight {
    constructor(currentState) {
        this.currentState = currentState;
        this.currentState = currentState;
    }
    changeState() {
        switch (this.currentState) {
            case LightColor.RED:
                this.currentState = LightColor.YELLOW;
                console.log("Зміна стану світлофору на: ", this.currentState);
                console.log('----------------------');
                break;
            case LightColor.YELLOW:
                this.currentState = LightColor.GREEN;
                console.log("Зміна стану світлофору на: ", this.currentState);
                console.log("----------------------");
                break;
            case LightColor.GREEN:
                this.currentState = LightColor.RED;
                console.log("Зміна стану світлофору на: ", this.currentState);
                console.log("----------------------");
                break;
        }
    }
}
