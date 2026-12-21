// function add(a) {
//     return function (b) {
//         return function (c) {
//             return a + b + c
//         }
//     }
// }

// console.log(add(1)(2)(3))

function calculatePrice(price) {
    return function (quantity) {
        return function (discount) {
            return price * quantity * (1 - discount / 100);
        };
    };
}

const priceForProduct = calculatePrice(1000);
const priceForTwoItems = priceForProduct(2);

console.log(priceForTwoItems(10)); // 1800