interface User {
  name: string;
  age: number;
}

type UserType = {
  name: string;
  age: string;
};

interface Admin extends User {
  role: string;
}

type AdminType = UserType & { role: string };

function updateUser(id: number, changes: Partial<User>) {}

interface Config {
  url?: string;
  timeout?: number;
}

const finalConfig: Required<Config> = {
  url: "https://api.com",
  timeout: 5000, // leaving either out is an error
};

type CreateUser = Omit<User, "age">;
type UserPreview = Pick<User, "name">;

type ExcludeName = Exclude<User, "name">;

// Generics

function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const arr1 = first([1, 2, 3]);
const arr2 = first(["h1", "h2"]);

// Constraints restrict what T can be with extends:

function getLength<T extends { length: number }>(item: T): number | undefined {
  return item.length;
}
// console.log(getLength("hello"));
// console.log(getLength(["hello", "bharathi"]));
// console.log(getLength(123));

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = {
  name: "bharathi",
  age: 25,
};
console.log(getProp(user, "name"));
console.log(getProp(user, "age"));
// console.log(getProp(user, "id"));
