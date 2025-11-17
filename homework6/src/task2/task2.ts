import { TrafficLight } from "./TrafficLight.js";
import { LightColor } from "./LightColor.js";

let currentColor: LightColor = LightColor.RED;
const trafficLight = new TrafficLight(currentColor);

console.log('Початковий стан світлофора:', currentColor);
trafficLight.changeState();
trafficLight.changeState();
trafficLight.changeState();


let currentColor2 = LightColor.YELLOW;
const trafficLight2 = new TrafficLight(currentColor2);
console.log("Початковий стан світлофора2:", currentColor2);
trafficLight2.changeState();
trafficLight2.changeState();

