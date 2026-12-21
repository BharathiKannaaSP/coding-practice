function outer () {
    let count = 0
    function inner() {
        count++
        console.log(count)
    }
    return inner
}

const counter = outer()
const counter2 = outer()
counter()
counter()
counter()
counter2()
counter2()

function createBalance(initialBalance = 0) {
    let balance = initialBalance

    return {
        deposit(amount) {
            balance += amount
            return balance
        },
        withdraw(amount) {
            if (amount > balance) return false
            balance -= amount
            return balance
        },
        getBalance() {
            return balance
        }
    }
}

const firstBalance = createBalance(100)
const secondBalance = createBalance(50)

console.log(firstBalance.withdraw(25))
console.log(firstBalance.getBalance())
console.log(secondBalance.getBalance())