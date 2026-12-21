// Shallow Copy it will only copy the first level of properties. Nested objects will still share the same reference.

// In the example below, we see that changing the top-level property in the copy does not affect the original, but changing a nested object does.
const original = {
  name: "Alice",
  address: {
    city: "Erode",
    zip: "12345",
    country: {
        name: 'India'
    }
  },
};

const copy = { ...original };

copy.name = "Bob";
console.log(original.name);
console.log(copy.name);

copy.address.city = "New Wonderland"; // This will also change the original because it's a shallow copy.
console.log(original.address.city);
console.log(copy.address.city);

copy.address.country.name = "USA"; // This will also change the original because it's a shallow copy.
console.log(original.address.country.name);
console.log(copy.address.country.name);
console.log('---');

// Deep copy it will create a completely independent copy of the object, including all nested objects. 
// Original is not affected by changes in the deep copy.
const deepCopy = structuredClone(original);

deepCopy.name = "Charlie";
console.log(original.name);
console.log(deepCopy.name);

deepCopy.address.city = "New City";
console.log(original.address.city);
console.log(deepCopy.address.city);

deepCopy.address.country.name = "Canada";
console.log(original.address.country.name);
console.log(deepCopy.address.country.name);

