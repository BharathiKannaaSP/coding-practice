// 'use strict'
const user = {
    name: 'Bharathi'
}

function greet(city) {
    console.log(this.name, city)
}
// greet(user, 'ss')

greet.call(user, 'Chennai')
greet.apply(user, ['Coimbatore'])

const boundFn = greet.bind(user, 'Erode')

boundFn()
