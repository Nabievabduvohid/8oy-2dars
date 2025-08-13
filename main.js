const userForm = document.getElementById("form");
const userName = document.getElementById("ism");
const userNumber = document.getElementById("raqam");
const boxWrapper = document.getElementById("wrapper");

const getApi = "http://localhost:3000/users";


let editId = null;

// Foydalanuvchilarni chiqarish
async function renderUser(url) {
  boxWrapper.innerHTML = "";

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.statusText);
    const data = await res.json();

    let html = "";
    data.forEach(user => {
      html += `
        <li class="w-[700px] mx-auto bg-orange-700 rounded-[20px] p-[20px] shadow shadow-emerald-950 mb-[40px] flex items-center justify-between">
          <div class="flex items-center gap-[20px]">
            <span>ID: ${user.id}</span>
            <h2>Name: ${user.name}</h2>
            <span>Number: ${user.number}</span>
          </div>

          <div class="flex items-center gap-[20px]">
            <button onclick="editUser(${user.id}, '${user.name}', '${user.number}')">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button onclick="deleteUser(${user.id})">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </li>
      `;
    });
    boxWrapper.innerHTML = html;
  } catch (error) {
    console.error("Xatolik:", error);
  }
}

renderUser(getApi);

// Qo‘shish / Tahrirlash
userForm.addEventListener("submit", async (evt) => {
  evt.preventDefault();

  const name = userName.value.trim();
  const number = userNumber.value.trim();

  if (!name || !number) {
    alert("Iltimos ism va raqam kiriting!");
    return;
  }

  try {
    let method = "POST";
    let url = getApi;

    if (editId) {
      method = "PUT";
      url = `${getApi}/${editId}`;
    }

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, number })
    });

    if (!res.ok) throw new Error(res.statusText);

    userForm.reset();
    editId = null;
    renderUser(getApi);

  } catch (err) {
    console.error("Serverga murojaat qilishda xatolik:", err);
  }
});

// O‘chirish
async function deleteUser(id) {
  if (confirm("Rostdan ham o‘chirmoqchimisiz?")) {
    try {
      const res = await fetch(`${getApi}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(res.statusText);
      renderUser(getApi);
    } catch (err) {
      console.error("Serverga murojaat qilishda xatolik:", err);
    }
  }
}

// Tahrirlash
function editUser(id, name, number) {
  userName.value = name;
  userNumber.value = number;
  editId = id;
}
