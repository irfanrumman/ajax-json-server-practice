// post korbo

// const apiUrl = "http://localhost:3000/books";
// const newBook = {
//   titel: "Mastering Python",
//   author: "Kalu",
// };
// await fetch(apiUrl, {
//   method: "post",
//   body: JSON.stringify(),
// });

async function prepareData() {
  const category = document.getElementById("categorydel").value;
  const apiUrl = `http://localhost:3000/${category}`;
  const response = await fetch(apiUrl);
  const data = await response.json();
  let option = "";
  for (element of data) {
    option += `<option value ="${element.id}">${element.titel}</option>`;
  }

  document.getElementById("selectData").innerHTML = option;
}

async function getCount() {
  const category = document.getElementById("category").value;
  const apiUrl = `http://localhost:3000/${category}`;
  const response = await fetch(apiUrl);
  const data = await response.json();
  let bookCount = 0;
  bookCount = data.length;
  let nextId = bookCount + 1 + "";
  // console.log(nextId);
  return nextId;
}

async function addBook() {
  const category = document.getElementById("category").value;
  const titel = document.getElementById("titel").value;
  const author = document.getElementById("author").value;
  const apiUrl = `http://localhost:3000/${category}`;
  const nextIdd = await getCount();
  const postData = { titel, author, id: nextIdd };
  console.log(postData);
  await fetch(apiUrl, {
    method: "post",
    body: JSON.stringify(postData),
  });
  // alert("Sucsessfully Book Added");
}

async function deleteData() {
  const category = document.getElementById("categorydel").value;
  const id = document.getElementById("selectData").value;

  const apiUrl = `http://localhost:3000/${category}/${id}`;
  await fetch(apiUrl, {
    method: "DELETE",
  });
  // alert("Sucsessfully Book Deleted");
  console.log("deleted, category is:", category);
  await prepareData();
}
document.getElementById("btn").addEventListener("click", addBook);
document.getElementById("btnDel").addEventListener("click", deleteData);
document.getElementById("categorydel").addEventListener("change", prepareData);
