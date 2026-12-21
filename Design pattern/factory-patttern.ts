class GooglePay {
  pay() {
    console.log("Google pay used");
  }
}

class CreditCard {
  pay() {
    console.log("Credit card  used");
  }
}

class PaymentFactory {
  static createPayment(method: 'GooglePay' | 'CreditCard') {
    if (method === "GooglePay") {
      return new GooglePay();
    }
    if (method === "CreditCard") {
      return new CreditCard();
    }
  }
}

const payment = PaymentFactory.createPayment("GooglePay");
const payment2 = PaymentFactory.createPayment("CreditCard");

payment?.pay();
payment2?.pay();
