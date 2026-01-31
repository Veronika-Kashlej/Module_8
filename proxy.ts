class SocialMediaAccount {
  email: string;
  password: string;
  constructor(email: string, password: string) {
    this.email = email;
    this.password = password;
  }

  getPassword() {
    console.log(this.password);
  }
}

class ProxyAccount {
  realAccount: SocialMediaAccount;
  constructor(realAccount: SocialMediaAccount) {
    this.realAccount = realAccount;
  }

  getPassword() {
    if (this.checkAcces()) {
      this.realAccount.getPassword();
    } else {
      console.log("Error! You are not authorized!");
    }
  }
  checkAcces() {
    return false;
  }
}

const account = new ProxyAccount(new SocialMediaAccount("xs", "sx"));
account.getPassword();
