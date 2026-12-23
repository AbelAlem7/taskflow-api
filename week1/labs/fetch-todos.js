try {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const todos = await response.json();

  console.log(todos);
} catch (error) {
  console.log("Something went wrong:", error.message);
}
