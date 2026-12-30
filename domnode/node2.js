const users = [
  {
    id: 1,
    name: "pooja",
    age: 22,
    gender: "female",
    address: "surat",
  },
  {
    id: 2,
    name: "priya",
    age: 21,
    gender: "female",
    address: "banglore",
  },
  {
    id: 3,
    name: "priyanka",
    age: 23,
    gender: "female",
    address: "ahmedabad",
  },
  {
    id: 4,
    name: "priyank",
    age: 27,
    gender: "male",
    address: "mumbai",
  },
  {
    id: 5,
    name: "krinal",
    age: 21,
    gender: "female",
    address: "yogi chowk",
  },
];

// console.log(users);

const addData = () => {
  let tbody = document.getElementById("tbody");

  for (let i = 0; i < users.length; i++) {
    let tr = document.createElement("tr");
    let idTd = document.createElement("td");
    let nameTd = document.createElement("td");
    let ageTd = document.createElement("td");
    let genderTd = document.createElement("td");
    let addressTd = document.createElement("td");

    idTd.innerHTML = users[i].id;
    nameTd.innerHTML = users[i].name;
    ageTd.innerHTML = users[i].age;
    genderTd.innerHTML = users[i].gender;
    addressTd.innerHTML = users[i].address;

    tbody.appendChild(tr);
    tr.appendChild(idTd);
    tr.appendChild(nameTd);
    tr.appendChild(ageTd);
    tr.appendChild(genderTd);
    tr.appendChild(addressTd);
  }
};
