function login() {
  const loginForm = document.getElementById("login_form");

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    try {
      fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      })
        .then((response) => {
          console.log(response);
          if (response.ok) {
            console.log("Login successfully");
            return response.json();
          } else {
            console.log("Login failed");
          }
        })
        .then((data) => {
          console.log(data);
          localStorage.setItem("accessToken", data.accessToken);
        })
        .catch((err) => {
          console.error("error:", err);
        });
    } catch (error) {
      console.log(error);
    }
  });
}

async function getOrderOrAdminOrOper(model) {
  let accessToken = localStorage.getItem("accessToken");

  const accessTokenExpTime = getTokenExpTime(accessToken);
  console.log("accessTokenExpTime:", accessTokenExpTime);
  if (accessTokenExpTime) {
    const currentTime = new Date();
    if (currentTime < accessTokenExpTime) {
      console.log("AccessToken faol");
    } else {
      console.log("Access tokenni vaqti chiqib ketdi");
      accessToken = await refreshToken();
    }
  } else {
    console.log("AccessToken chiqish vaqti berilmagan");
  }

  fetch(`http://localhost:3000/api/${model}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        console.log("Request failed with status:", response.status);
      }
    })
    .then((modelData) => {
      console.log(modelData);
      if (model == "admin") {
        displayAdmins(modelData.data);
      }
      if (model == "order") {
        displayOrders(modelData.data);
      }
      if (model == "operation") {
        displayOperations(modelData.data);
      }
    })
    .catch((error) => {
      console.log("Error: ", error);
    });
}

function displayAdmins(adminData) {
  const adminsList = document.getElementById("list");
  adminData.forEach((admin) => {
    const listItem = document.createElement("li");
    listItem.textContent = `${admin.full_name} | Login: ${admin.user_name} | Tel: ${admin.phone_number} | Email: ${admin.email} | TG: ${admin.tg_link}`;
    adminsList.appendChild(listItem);
  });
}

function displayOrders(orderData) {
  const ordersList = document.getElementById("list");
  orderData.forEach((order) => {
    const listItem = document.createElement("li");
    listItem.textContent = `Order: #${order.id} | Link: ${order.product_link} | Quantity: ${order.quantity} | Total price: ${order.sum} | Delivery: ${order.truck}`;
    ordersList.appendChild(listItem);
  });
}

function displayOperations(operationData) {
  const operationsList = document.getElementById("list");
  operationData.forEach((operation) => {
    const listItem = document.createElement("li");
    listItem.textContent = `Operation: #${operation.id} | Date: ${operation.operation_date} | Admin: ${operation.admin?.full_name || "—"} | Order: ${operation.order?.id || "—"} | Description: ${operation.description}`;
    operationsList.appendChild(listItem);
  });
}

function getTokenExpTime(token) {
  const decodedToken = JSON.parse(atob(token.split(".")[1]));

  if (decodedToken.exp) {
    return new Date(decodedToken.exp * 1000);
  }
  return null;
}

async function refreshToken() {
  const loginUrl = "/login";
  try {
    const response = await fetch("http://localhost:3000/api/auth/refresh", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (data.error && data.error == "jwt expired") {
      console.log("Refresh tokenning vaqti chiqib ketgan");
      return window.location.replace(loginUrl);
    }
    console.log("Tokenlar refresh token yordami yangilandi");
    localStorage.setItem("accessToken", data.accessToken);
    return data.accessToken;
  } catch (error) {
    console.log(error);
    return window.location.replace(loginUrl);
  }
}
