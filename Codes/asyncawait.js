function fetch() {
  return new Promise((resolve) => {
      resolve("Data received");
  });
}

async function Hi() {
  const res = await fetch();
  console.log("Res got");
  return res;
}

Hi().then(console.log);

console.log("Started");
