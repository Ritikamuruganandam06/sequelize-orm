const fetchData = () => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("bharath");
    }, 2000);
  });
  return promise;
};
const greet_user = async () => {
  const name = await fetchData();
  console.log(`Hello ${name}`);
};

greet_user();