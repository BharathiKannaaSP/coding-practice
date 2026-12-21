function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
        fn.apply(this, args)
    }, delay);
  };
}

const search = debounce((val) => {
  console.log("Searching...", val);
}, 4000);

search("hello");
search("hello1");
search("hello11");
search("hello111");
search("hello1111");
