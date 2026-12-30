const users = [
  {
    id: 1,
    name: "pooja",
    age: 22,
    gender: "female",
    address: "surat",
    url:"../image/images.jpg"
  },
  {
    id: 2,
    name: "priya",
    age: 21,
    gender: "female",
    address: "banglore",
    url:"../image/img2.jpg"
  },
  {
    id: 3,
    name: "priyanka",
    age: 23,
    gender: "female",
    address: "ahmedabad",
    url:"../image/img3.jpg"
  },
  {
    id: 4,
    name: "priyank",
    age: 27,
    gender: "male",
    address: "mumbai",
    url:"../image/img4.jpg"
  },
  {
    id: 5,
    name: "krinal",
    age: 21,
    gender: "female",
    address: "yogi chowk",
    url:"../image/images.jpg"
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
    let imageTd = document.createElement("td");
    let img = document.createElement("img");
    let actionTd = document.createElement("td");
    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "delete";
    deleteBtn.className = "btn btn-danger";
    deleteBtn.addEventListener("click",()=>{
      tr.remove();
    })

    idTd.innerHTML = users[i].id;
    nameTd.innerHTML = users[i].name;
    ageTd.innerHTML = users[i].age;
    genderTd.innerHTML = users[i].gender;
    addressTd.innerHTML = users[i].address;
    img.src = users[i].url;
    img.style.width = "100px";
    img.style.height = "100px";

    tbody.appendChild(tr);
    tr.appendChild(idTd);
    tr.appendChild(nameTd);
    tr.appendChild(ageTd);
    tr.appendChild(genderTd);
    tr.appendChild(addressTd);
    tr.appendChild(imageTd);
    imageTd.appendChild(img);
    tr.appendChild(actionTd);
    actionTd.appendChild(deleteBtn);
  }
};
