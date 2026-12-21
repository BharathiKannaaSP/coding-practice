Promise.myPromiseAll = function (promises) {
  return new Promise((resolve, reject) => {
    const result = [];
    let completed = 0;

    if (promises.length === 0) {
      resolve([]);
    }

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          result[index] = value;
          completed++;

          if (completed === promises.length) {
            resolve(result);
          }
        })
        .catch(reject);
    });
  });
};

const p1 = new Promise((res) => res("Hello"));
const p2 = 2;
// const p3 = Promise.reject("Error");
const p3 = 3;

Promise.myPromiseAll([p1, p2, p3])
  .then(console.log)
  .catch((err) => console.error(err));
