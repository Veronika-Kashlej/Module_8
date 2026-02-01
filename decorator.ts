class Notifier {
  send(message: string) {
    console.log(`${message} sended`);
  }
}

class Decorator implements Notifier {
  notifier: Notifier;
  constructor(notifier: Notifier) {
    this.notifier = notifier;
  }
  send(message: string): void {
    this.notifier.send(message);
  }
}

class SMSDecorator extends Decorator {
  send(message: string): void {
    super.send(message);
    console.log(`${message} sended to SMS`);
  }
}

class FacebookDecorator extends Decorator {
  send(message: string): void {
    super.send(message);
    console.log(`${message} sended to Facebook`);
  }
}

const notifier = new Notifier();
notifier.send("Hello from basic notifier");

const SMSNotifier = new SMSDecorator(notifier);
SMSNotifier.send("Hello");

const facebookNotifier = new FacebookDecorator(notifier);
facebookNotifier.send("Hello");

const SMSandFacebookNotifier = new FacebookDecorator(SMSNotifier);
SMSandFacebookNotifier.send("Hello");
