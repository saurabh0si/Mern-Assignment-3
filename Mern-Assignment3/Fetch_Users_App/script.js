const API_URL = "https://jsonplaceholder.typicode.com/users";

const fetchUsersBtn = document.getElementById("fetch-users-btn");
const statusMessageEl = document.getElementById("status-message");
const usersContainerEl = document.getElementById("users-container");

async function getUsers() {
  statusMessageEl.textContent = "Loading users...";
  statusMessageEl.className = "status-message loading";
  usersContainerEl.innerHTML = "";
  fetchUsersBtn.disabled = true;

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch users (HTTP ${response.status})`);
    }

    const users = await response.json();
    statusMessageEl.textContent = "";
    statusMessageEl.className = "status-message";

    users.forEach((user) => {
      const card = document.createElement("article");
      card.className = "user-card";

      const nameHeading = document.createElement("h2");
      nameHeading.textContent = user.name;

      const emailPara = document.createElement("p");
      emailPara.innerHTML = `<strong>Email:</strong> `;
      emailPara.append(document.createTextNode(user.email));

      const phonePara = document.createElement("p");
      phonePara.innerHTML = `<strong>Phone:</strong> `;
      phonePara.append(document.createTextNode(user.phone));

      card.append(nameHeading, emailPara, phonePara);
      usersContainerEl.appendChild(card);
    });
  } catch (error) {
    statusMessageEl.textContent = `Error: ${error.message || "Unable to fetch user information."}`;
    statusMessageEl.className = "status-message error";
  } finally {
    fetchUsersBtn.disabled = false;
  }
}

fetchUsersBtn.addEventListener("click", getUsers);
