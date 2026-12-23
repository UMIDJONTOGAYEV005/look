let customersList = document.querySelector(".customers-list");
let userAdd = document.querySelector("#userAdd");
let foodsSelect = document.querySelector("#foodsSelect");
let clientId = document.querySelector("#clientId");
let userHeader = document.querySelector("#userHeader");
let ordersList = document.querySelector(".orders-list");

let savedUserId = window.localStorage.getItem("userId");
let savedUserName = window.localStorage.getItem("userName");

async function userAcc() {
    let users = await axios.get("https://look-1-hm89.onrender.com/users");
    users = users.data.data;
    customersList.innerHTML = "";
    for (const user of users) {
        customersList.innerHTML += `
            <li class="customer-item" onclick="getData(${user.userId}, '${user.username}')">
                <span class="customer-name">${user.username}</span>
                <a class="customer-phone" href="tel:${user.telephone}">${user.telephone}</a>
            </li>`;
    }
}

async function getData(IdOfUser, username) {
    window.localStorage.setItem("userId", IdOfUser);
    window.localStorage.setItem("userName", username);
    clientId.textContent = IdOfUser;
    userHeader.textContent = username;
    await buyurtma(IdOfUser);
}

userAdd.addEventListener("submit", async (e) => {
    e.preventDefault();

    let data = {
        username: usernameInput.value,
        telephone: telephoneInput.value,
    };

    try {
        await axios.post("https://look-1-hm89.onrender.com/users", data);
        userAdd.reset();
        userAcc();
    } catch (err) {
        console.log(err.response?.data || err.message);
    }
});

async function Zakaz() {
    let foods = await axios.get("https://look-1-hm89.onrender.com/foods");
    foods = foods.data.data;
    foodsSelect.innerHTML = "";
    for (const food of foods) {
        foodsSelect.innerHTML += `<option value="${food.foodId}">${food.food_name}</option>`;
    }
}

async function buyurtma(userId) {
    try {
        let res = await axios.get(`https://look-1-hm89.onrender.com/orders/${userId}`);
        let orders = res.data.data;

        ordersList.innerHTML = "";

        for (const order of orders) {
            for (const food of order.foods) {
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
    } catch (err) {
        console.log(err);
    }
}

foodsForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    let currentUserId = window.localStorage.getItem("userId");
    if (!currentUserId) return;

    let newOrder = {
        userId: currentUserId,
        foodId: foodsSelect.value,
        count: foodsCount.value,
    };

    try {
        await axios.post("https://look-1-hm89.onrender.com/orders", newOrder);
        foodsCount.value = "";
        await buyurtma(currentUserId);
    } catch (err) {
        console.log(err.response?.data || err.message);
    }
});

userAcc();
Zakaz();

if (savedUserId) {
    clientId.textContent = savedUserId;
    userHeader.textContent = savedUserName;
    buyurtma(savedUserId);
}