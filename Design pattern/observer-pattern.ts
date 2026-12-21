// Definition of Observer pattern
// The Observer pattern allows an object (subject) to notify a list of dependent objects (observers) about any state changes.

type Observer = () => void

class OrderService {
    observers: Observer[] = []

    subscribe (observe: Observer) {
        this.observers.push(observe)
    }

    create () {
        console.log('Order created')
        this.observers.forEach(observer => observer())
    }
}

const order = new OrderService()

order.subscribe(() => {
    console.log('Email sent')
})

order.subscribe(() => {
    console.log('SMS sent')
})

order.create()