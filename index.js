let customersList = document.querySelector(".customers-list");
let userAdd = document.querySelector("#userAdd");
let foodsSelect = document.querySelector("#foodsSelect");
let clientId = document.querySelector("#clientId");
let userHeader = document.querySelector("#userHeader");
let ordersList = document.querySelector(".orders-list");

async function userAcc() {
    let users = await axios.get("https://look-1-hm89.onrender.com/users");
    users = users.data.data;
    customersList.innerHTML = "";
    for (const user of users) {
        customersList.innerHTML += `
      <li class="customer-item" onclick="getData(${user.userId})">
        <span class="customer-name">${user.username}</span>
        <a class="customer-phone" href="tel:${user.telephone}">${user.telephone}</a>
      </li>`;
    }
}
userAcc();
async function getData(IdOfUser) {
    let users = await axios.get("https://look-1-hm89.onrender.com/users");
    users = users.data.data;
    console.log(IdOfUser);
    window.localStorage.setItem("userId", IdOfUser);
    for (const user of users) {
        if (user.userId == IdOfUser) {
            let response = await axios.get(
                "https://look-1-hm89.onrender.com/orders/1",
            );
            clientId.textContent = IdOfUser;
            userHeader.textContent = user.username;
            console.log(response);
        }
    }
}

userAdd.addEventListener("submit", async (e) => {
    e.preventDefault();

    let data = {
        username: usernameInput.value,
        telephone: telephoneInput.value,
    };

    try {
        await axios.post("https://look-1-hm89.onrender.com/users", data);
        userAcc();
        userAdd.reset();
    } catch (err) {
        console.log(err.response?.data || err.message);
    }
});
async function Zakaz() {
    let foods = await axios.get("https://look-1-hm89.onrender.com/foods");
    foods = foods.data.data;
    foodsSelect.innerHTML = "";
    for (const food of foods) {
        foodsSelect.innerHTML += `
      <select >
			<option value="${food.foodId}">${food.food_name}</option>
	    </select>`;
    }
}
Zakaz();

async function buyurtma(userId) {
  let res = await axios.get(`https://look-1-hm89.onrender.com/orders/${userId}`);
  let orders = res.data.data;

  ordersList.innerHTML = "";

  for (const order of orders) {
    let food = order.foods[0];

    ordersList.innerHTML += `
      <li class="order-item">
        <img src="https://look-1-hm89.onrender.com${food.food_img}" alt="${food.food_name}">
        <div>
          <span class="order-name">${food.food_name}</span>
          <span class="order-count">${order.count}</span>
        </div>
      </li>
    `;
  }
}

userAcc();

let savedUserId = window.localStorage.getItem("userId") || 1;
buyurtma(savedUserId);
userAcc();
buyurtma();

