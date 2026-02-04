const name = document.querySelector(".name");
const age = document.querySelector(".age");
const create = document.querySelector(".create");
const save = document.querySelector(".save");
const list = document.querySelector(".list");
const body = document.querySelector("body")

getPersons();
//!CREATE создать
create.addEventListener("click", addPerson);

function addPerson() {
  let person = {
    name: name.value,
    age: age.value,
    id: Date.now(),
  };

  let data = JSON.parse(localStorage.getItem("persons")) || [];
  data.push(person);
  localStorage.setItem("persons", JSON.stringify(data));
  getPersons();
  name.value = "";
  age.value = "";
};
//!READ отобрежения
function getPersons() {
  list.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("persons")) || [];

  data.forEach((person, idx) => {
    let card = document.createElement("div");
    card.classList.add("card");
    let text = document.createElement("div");
    text.classList.add("text");
    let btns = document.createElement("div");
    btns.classList.add("btns");
    let name = document.createElement("h2");
    name.textContent = "Name: " + person.name;
    let age = document.createElement("h2");
    age.textContent = "Age: " + person.age;
    let edit = document.createElement("button");
    edit.textContent = "edit";

    edit.addEventListener("click", () => getOnePerson(idx));

    let del = document.createElement("button");
    del.textContent = "delete";

    del.addEventListener("click", () => delPerson(person.id));

    text.append(name, age);
    btns.append(edit, del);
    card.append(text, btns);
    list.append(card);
  });
}
//! DELETE удаления
function delPerson(id) {
  let data = JSON.parse(localStorage.getItem("persons")) || [];
  data = data.filter((el) => el.id !== id);
  localStorage.setItem("persons", JSON.stringify(data));
  getPersons();
};   
//!UPDATE редактирование
function getOnePerson(idx) {
  let data = JSON.parse(localStorage.getItem("persons")) || [];
  let onePerson = data.splice(idx, 1)[0];
  name.value = onePerson.name;
  age.value = onePerson.age;
  age.setAttribute("id", idx);
  create.style.display = "none";
  save.style.display = "block";
}
//? Сохранение изменений
save.addEventListener("click", () => {
  let index = age.id;

  let editedPerson = {
    id: Date.now(),
    name: name.value,
    age: age.value,
  };
  let data = JSON.parse(localStorage.getItem("persons")) || [];
  data.splice(index, 1, editedPerson);
  localStorage.setItem("persons", JSON.stringify(data));
  getPersons()
  name.value = "";
  age.value = "";
});


