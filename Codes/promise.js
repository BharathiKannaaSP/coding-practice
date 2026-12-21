// Promise syntax
// const p = new Promise((resolve, reject) => {
//   let success = false;
//   if (success) {
//     resolve("Data success");
//   }
//   reject("Data failed");
// });

// p.then(console.log).catch((err) => console.error(err));

// const p1 = new Promise(res => res('Hello'))
// const p2 = 2
// const p3 = Promise.reject('Error')


// Promise.all([p1,p2,p3]).then(console.log).catch(err => console.error(err))
// Promise.allSettled([p1,p2,p3]).then(console.log)
// Promise.race([p1,p2,p3]).then(console.log)
// Promise.any([p1,p2,p3]).then(console.log)

const p1 = new Promise(res => res('Hello'));
const p2 = 2;
const p3 = Promise.reject('Error');

console.log('Start');

Promise.all([p1, p2, p3])
  .then(console.log)
  .catch(err => console.log('all:', err));

Promise.allSettled([p1, p2, p3])
  .then(result => console.log('allSettled:', result));

Promise.race([p1, p2, p3])
  .then(result => console.log('race:', result));

Promise.any([p1, p2, p3])
  .then(result => console.log('any:', result));

console.log('End');