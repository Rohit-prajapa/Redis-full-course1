const client = require('./client');

async function init() {
  await client.set("user:6", JSON.stringify({ name: "John Doe", age: 30 }));
  const result = await client.get("user:6");
  console.log(result);
}

init();
