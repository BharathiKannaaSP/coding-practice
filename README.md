# Frontend Interview Practice

A collection of JavaScript exercises, frontend interview notes, low-level design
examples, and a React demo. The snippets are learning exercises, not
production-ready libraries.

## Project structure

```text
.
├── Codes/                      JavaScript exercises
│   ├── LLD/                    LRU cache and rate limiter
│   └── polyfills/              call/apply/bind, flat, map, Promise.all
├── demo/                       React + Vite application
│   └── src/
│       ├── components/         React examples
│       ├── context/            Theme context
│       ├── hooks/              useDebounce
│       └── redux/              Redux Toolkit counter
└── varletconst.md              JavaScript variable notes
```

## Getting started

Use Node.js **20.19+ on Node 20, or 22.12+** and pnpm for the React
application, as required by the installed Vite version. If pnpm is not
installed, see the [pnpm installation guide](https://pnpm.io/installation).

From the repository root:

```bash
cd demo
pnpm install
pnpm dev       # Start the Vite development server; use the URL it prints
pnpm build     # Build for production
pnpm preview   # Preview a production build
pnpm lint      # Run ESLint
```

`pnpm build` runs Vite; it is not a separate TypeScript type check.

Run individual JavaScript exercises from the repository root:

```bash
node Codes/binarySearch.js
node Codes/polyfills/promise.all.js
node Codes/LLD/LRUCache.js
```

Most exercises include sample calls and print their results. Some use timers;
for example, `Codes/debounce.js` waits four seconds before logging.

## React demo

The app starts in `demo/src/main.jsx` with React Strict Mode, the Redux provider,
and the theme provider. `demo/src/App.jsx` currently renders the
`MemoAndCallback` example. To try another example, import it and change the
rendered component in `App.jsx`.

| Example | What to explore |
|---|---|
| `components/MemoAndCallback.jsx` | `memo`, `useMemo`, `useCallback`, and render logs |
| `components/Debounce.jsx` | Debouncing an input value with `hooks/useDebounce.js` |
| `components/Theme.jsx` | Reading and changing theme through context |
| `components/Counter.jsx` | Dispatching actions and selecting state with Redux Toolkit |
| `components/InfiniteScroll.jsx` | Pagination, search, `fetch`, and `IntersectionObserver` |
| `components/React19.tsx` | An experimental React 19 feature example; not enabled by default |

The infinite-scroll example requests product data from
[DummyJSON](https://dummyjson.com/) and needs network access. The debounce
example logs a simulated API call rather than making one. Strict Mode can run
additional development-only renders and effect setup/cleanup cycles.

## Interview guide

### 1. JavaScript fundamentals

Start with `varletconst.md`, `Codes/primitiveandnonprimitive.js`,
`Codes/shallowanddeepCopy.js`, and `Codes/inheritance.js`.

- **Bindings:** `var` is function-scoped; `let` and `const` are block-scoped
  and have a temporal dead zone. `const` prevents reassignment, not mutation
  of an object it references.
- **Values and references:** JavaScript passes values. An object variable holds
  a reference value, so two variables can refer to the same object.
- **Copying:** spread and `Object.assign` make shallow copies. Nested objects
  remain shared. `structuredClone` handles many built-in types and cycles, but
  not functions. JSON serialization has different limitations.
- **Prototypes:** property lookup follows the prototype chain. Classes and
  `extends` provide syntax over JavaScript's prototype-based model.

**Practice:** Explain why `{} === {}` is false, demonstrate a nested mutation
after a shallow copy, and describe the difference between a constructor's
`prototype` and an object's prototype.

### 2. Arrays, strings, and hash maps

Explore `Codes/reverse.js`, `fibonacci.js`, `findDup.js`, `freq.js`,
`compressString.js`, `anagram.js`, `palindrome.js`, `twoSum.js`,
`fillZeroLast.js`, `missingNumber.js`, `minmax.js`, `secondLargest.js`,
`mergeSortedArray.js`, and `groupByObject.js`.

| Pattern | Example | Interview discussion |
|---|---|---|
| Set / map | Duplicate detection, frequencies | Average O(n) time and O(n) extra space for a single pass |
| Hash lookup | `twoSum.js` | Store seen values and look up the complement; average O(n) time, O(n) space |
| Two pointers | Reversing, moving zeros | Compare in-place algorithms with approaches that allocate a copy |
| Recursion | `fibonacci.js` | Naive recursion repeats work; memoization or iteration avoids it |
| Grouping | `groupByObject.js` | Compare an accumulator with `Object.groupBy` |
| Run-length encoding | `compressString.js` | Count consecutive characters; consider empty input and output formatting |

The iterative Fibonacci example returns an array, so it uses O(n) output space;
computing only the nth value can use O(1) auxiliary space. Naive recursive
Fibonacci takes exponential time and O(n) stack space; the memoized example
reduces the work to O(n) time and O(n) space.

`missingNumber.js` includes a sum-based solution for exactly one missing value
from `1..n` and a Set-based solution for multiple missing values.
`minmax.js` scans once, handles all-positive and all-negative arrays, and
returns `null` for an empty array.

**Practice:** Explain why default `Array.prototype.sort()` compares strings,
how to sort numbers, and why sorting mutates the original array. Consider
Unicode code points and grapheme clusters when reversing user-visible text.

### 3. Searching, sorting, and sliding windows

- `Codes/linearSearch.js`: linear search takes O(n) time and does not require
  sorted input.
- `Codes/binarySearch.js`: binary search requires sorted input, takes
  O(log n) time and O(1) extra space, and returns `-1` when not found.
- `Codes/findPeakElement.js`: binary search finds a local peak index in O(log n)
  time and O(1) extra space; it returns `-1` for an empty array.
- `Codes/mergeSortedArray.js`: merges two already-sorted arrays in O(n + m)
  time and O(n + m) output space.
- `Codes/secondLargest.js`: finds the second distinct-largest value in O(n)
  time and O(1) extra space; it returns `null` when there is no such value.
- `Codes/bubbleSort.js`: bubble sort takes O(n²) worst-case time, O(n) best-case
  time with its early exit, and sorts the input array in place.
- `Codes/longestNonRepeatChar.js`: a set and two pointers maintain a window
  without repeated characters. The window updates are O(n), but creating
  successive substring copies can add to the total cost. The example throws
  for empty input.
- `Codes/longestPrefix.js`: compares prefixes across strings; discuss the empty
  input case before using it as a general-purpose function.

**Optimization exercise:** Track the best start and length while scanning and
call `slice` once at the end. Explain why each character enters and leaves the
window at most once.

**Practice:** Adapt binary search to find the first occurrence of a duplicate;
explain why the loop uses `left <= right`.

### 4. Closures and function utilities

See `Codes/closures.js`, `currying.js`, `addMemo.js`,
`callapplybind.js`, `debounce.js`, and `throttle.js`.

- A **closure** retains access to its lexical scope. It can hold private state
  for a counter, cache, or timer.
- **Currying** transforms a function into a sequence of calls, such as
  `add(2)(3)(5)`.
- **Memoization** caches results. The example uses `JSON.stringify` for keys;
  that does not preserve all JavaScript values or object identity, and the
  cache has no size limit.
- `call` and `apply` invoke a function immediately; `bind` returns a new
  function. Arrow functions capture `this` lexically.
- **Debounce** waits until calls stop; the example keeps the latest call.
  **Throttle** limits the call rate; this example invokes on the leading edge.

```js
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```

**Practice:** Implement a trailing throttle and a cancellable debounce.
Explain why recreating a debounced function on every React render can defeat
the debounce.

### 5. Promises, async/await, and polyfills

Explore `Codes/promise.js`, `Codes/asyncawait.js`, and `Codes/polyfills/`.
Promises settle once: they become fulfilled or rejected. Promise callbacks are
microtasks; in the example below, they run before the timer callback:

```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);
// 1, 4, 3, 2
```

| Combinator | Behavior |
|---|---|
| `Promise.all` | Fulfills when all fulfill; rejects on the first rejection |
| `Promise.allSettled` | Fulfills with a result for each settled input |
| `Promise.race` | Settles with the first input to settle |
| `Promise.any` | Fulfills with the first fulfillment; rejects if all reject |

The `promise.all.js` exercise preserves input order and wraps values with
`Promise.resolve`. It is an array-oriented teaching implementation, not a
complete replacement for the native iterable-based API. Likewise, the
`myMap`, `myFlat`, and `myCall`/`myApply`/`myBind` exercises do not cover all
native edge cases, such as sparse arrays, default depth, primitive contexts,
or constructor behavior. Modifying built-in prototypes is for practice here.

**Practice:** Implement `allSettled`, test empty inputs and rejection, and
compare polyfill behavior with native methods.

### 6. React, state, and performance

**Hooks and effects**

- `useState` schedules updates; use a functional update when the next value
  depends on the previous value.
- `useEffect` synchronizes with an external system. Its cleanup runs before
  re-running the effect and on unmount.
- `useRef` holds a mutable value without scheduling a render.
- `useDebounce` delays publishing a value and cancels the previous timer in
  its cleanup. `Debounce.jsx` passes a 2-second delay.

**Rendering and optimization**

`MemoAndCallback.jsx` combines `memo`, `useMemo`, and `useCallback`. `memo`
compares props shallowly; stable callback references can help a memoized child
skip an unnecessary render. `useMemo` caches a computed value and
`useCallback` caches a function between renders while dependencies remain
equal. Neither guarantees that a component will never re-render.

Measure with React DevTools before adding memoization: comparisons and
complexity have costs too. React Compiler is configured in
`demo/vite.config.js`, so observed behavior can differ from a project without
the compiler.

**Context and Redux**

`ThemeContext.jsx` provides theme state and a toggle. Context avoids passing
values through every intermediate component; consumers update when the
provided value changes. Consider stabilizing a provider value if profiling
shows unnecessary work.

The counter uses Redux Toolkit's `createSlice` and `configureStore`.
Components dispatch actions and select state; reducers in a slice can use
mutation-like syntax because Immer creates the immutable update.

**Infinite scroll**

The example uses a callback ref and `IntersectionObserver` to request pages,
and `AbortController` to cancel requests when an effect is cleaned up. For
production, consider checking `response.ok`, showing loading and error states,
disconnecting observers on cleanup, and virtualizing very long lists. The
current fetch effect also depends on the immediate search value, so investigate
whether requests happen before the debounce delay.

**Practice:** Explain effect dependencies, list keys, context vs Redux, and
why an observer can be preferable to handling every scroll event. Compare a
custom hook with a higher-order component.

### 7. Low-level design

#### LRU cache

`Codes/LLD/LRUCache.js` uses insertion-ordered `Map` entries. Accessing or
updating a key moves it to the most-recent position; inserting beyond capacity
evicts the oldest entry. Operations are expected to be O(1) on average, with
O(capacity) storage.

**Practice:** Implement the same design with a hash map and doubly linked list.
Discuss zero capacity, missing keys, TTL, and concurrent access.

#### Rate limiter

`Codes/LLD/Ratelimiter.js` uses a sliding-window log: it keeps timestamps per
user, removes expired entries, and admits requests while the count is below the
limit. Its array `shift()` can be costly; storing a queue head index avoids
repeatedly shifting remaining items. Idle user entries are not cleaned up.

Compare a fixed-window counter, sliding-window log, token bucket, and leaky
bucket. For distributed systems, discuss atomic shared storage, expiration,
clock assumptions, and a `Retry-After` response.

### 8. Further study

These are interview topics, not claims about additional files in this repo:

- DOM event propagation, delegation, and browser rendering.
- Longest common substring with dynamic programming; a rolling row can reduce
  auxiliary space from O(n × m) to O(m).
- A Splitwise-style design: calculate net balances, match debtors with
  creditors, and use integer minor currency units to avoid floating-point
  rounding errors.
- React higher-order components, Suspense, and the React 19 APIs in the
  experimental demo.

## Suggested study plan

| Day | Focus |
|---|---|
| 1 | JavaScript bindings, references, copies, and prototypes |
| 2 | Arrays, strings, hash maps, and two pointers |
| 3 | Search, sorting, sliding windows, and complexity |
| 4 | Closures, `this`, currying, memoization, debounce, and throttle |
| 5 | Promises, async/await, event loop, and polyfills |
| 6 | React hooks, rendering, context, Redux, and infinite scroll |
| 7 | LRU cache, rate limiting, and mock interview questions |

For each exercise, state assumptions, test edge cases, explain time and space
complexity, and identify one potential improvement.
