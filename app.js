let items = JSON.parse(localStorage.getItem("items"));


  localStorage.setItem("items", JSON.stringify(items));
  
function addItem() {
  const title = document.getElementById("title").value;
  const price = document.getElementById("price").value;
  const category = document.getElementById("category").value;
  const imageFile = document.getElementById("image").files[0];

  if (!title || !price) return alert("Fill required fields");

  const reader = new FileReader();

  reader.onload = function () {
    const item = {
      id: Date.now(),
      title,
      price,
      category,
      image: reader.result || "https://via.placeholder.com/120"
    };

    items.push(item);
    localStorage.setItem("items", JSON.stringify(items));
    renderItems();
  };

  if (imageFile) reader.readAsDataURL(imageFile);
  else reader.onload();
}

function deleteItem(id) {
  items = items.filter(i => i.id !== id);
  localStorage.setItem("items", JSON.stringify(items));
  renderItems();
}

function renderItems() {
  const container = document.getElementById("listings");
  const search = document.getElementById("search").value.toLowerCase();

  container.innerHTML = "";

  items
    .filter(item => item.title.toLowerCase().includes(search))
    .forEach(item => {
      container.innerHTML += `
        <div class="card">
          <img src="${item.image}" />
          <div>
            <h3>${item.title}</h3>
            <p>₹${item.price}</p>
            <small>${item.category}</small><br/>
            <button class="delete" onclick="deleteItem(${item.id})">Delete</button>
          </div>
        </div>
      `;
    });
}

renderItems();