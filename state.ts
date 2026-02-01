class SmartBulb {
  state: State;
  constructor() {
    this.state = new OffState();
    this.state.setContext(this);
  }
  changeState(state: State) {
    this.state = state;
    this.state.setContext(this);
  }
  pressButton() {
    this.state.pressButton();
  }
}

abstract class State {
  context: SmartBulb;
  setContext(context: SmartBulb) {
    this.context = context;
  }
  abstract pressButton(): void;
}

class OffState extends State {
  pressButton(): void {
    const newState = new LowBrightnessState();
    newState.setContext(this.context);
    this.context.changeState(newState);
    console.log("The light is on. Brightness: 30%");
  }
}
class LowBrightnessState extends State {
  pressButton(): void {
    const newState = new MediumBrightnessState();
    newState.setContext(this.context);
    this.context.changeState(newState);
    console.log("The light is on. Brightness: 50%");
  }
}
class MediumBrightnessState extends State {
  pressButton(): void {
    const newState = new HighBrightnessState();
    newState.setContext(this.context);
    this.context.changeState(newState);
    console.log("The light is on. Brightness: 100%");
  }
}
class HighBrightnessState extends State {
  pressButton(): void {
    const newState = new LowBrightnessState();
    newState.setContext(this.context);
    this.context.changeState(newState);
    console.log("The light is off. Brightness: 0%");
  }
}

const bulb = new SmartBulb();

bulb.pressButton();
bulb.pressButton();
bulb.pressButton();
bulb.pressButton();

bulb.changeState(new MediumBrightnessState());
bulb.pressButton();
