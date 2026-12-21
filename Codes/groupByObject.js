const userDetails = [
  {
    name: "John",
    place: "New York",
  },
  {
    name: "Jane",
    place: "Los Angeles",
  },
  {
    name: "Alice",
    place: "Chicago",
  },
  {
    name: "Bob",
    place: "San Francisco",
  },
  {
    name: "Charlie",
    place: "Miami",
  },
  {
    name: "David",
    place: "Chicago",
  },
  {
    name: "Eve",
    place: "New York",
  },
];

let hash = {};

for (let i = 0; i < userDetails.length; i++) {
  const name = userDetails[i].name;
  const place = userDetails[i].place;

  if (!hash[place]) {
    hash[place] = [];
  }

  hash[place].push(name);
}

console.log(hash);

// Object.groupBy
const result = Object.groupBy(userDetails, (user) => user.place);

const nameByPlace = Object.fromEntries(
  Object.entries(result).map(([place, users]) => [
    place,
    users.map((user) => user.name),
  ]),
);

console.log(result, '---- ', nameByPlace);
