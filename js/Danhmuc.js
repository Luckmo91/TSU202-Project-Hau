///Phân trang ///
let currentPage = 1;  
const itemsPerPage = 8;

//Tạo dữ liệu///
let categories = JSON.parse(localStorage.getItem("categories"));
if (!categories){
    categories = [
        {id:"DM001", productName:"Quần áo", status:"Đang hoạt động"},
        {id:"DM002", productName:"Kính mắt", status:"Ngừng hoạt động"},
        {id:"DM003", productName:"Giày dép", status:"Đang hoạt động"},
        {id:"DM004", productName:"Thời trang nam", status:"Ngừng hoạt động"},
        {id:"DM005", productName:"Thời trang nữ", status:"Ngừng hoạt động"},
        {id:"DM006", productName:"Hoa quả", status:"Ngừng hoạt động"},
        {id:"DM007", productName:"Rau", status:"Đang hoạt động"},
        {id:"DM008", productName:"Điện thoại", status:"Ngừng hoạt động"},
        {id:"DM009", productName:"Đồ chơi", status:"Đang hoạt động"},
        {id:"DM010", productName:"Laptop", status:"Ngừng hoạt động"},
    ];
}
localStorage.setItem("categories",JSON.stringify(categories));
// Render dữ liệu ////
function renderCategories(arr) {
    let tableCategories = document.getElementById("table-categories");
    tableCategories.innerHTML = ""; // reset du lieu ben trong the
    // --- LOGIC PHÂN TRANG ---
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedItems = arr.slice(startIndex, endIndex);
    let newCategories = paginatedItems.map((c) => {
      let statusClass = (c.status === "Đang hoạt động") ? "status-active" : "status-inactive";
        return `
            <tr>
                <td>${c.id}</td>
                <td>${c.productName}</td>
                <td>    
                <span class="status-badge ${statusClass}">
                <span class="status-dot"></span>
                ${c.status}
                </span> 
                </td>
                    <td >
                    <button class="delete" onclick="handleDelete('${c.id}')" ><img src="../img/delete.png" alt=""></button>
                    <button class="edit" onclick="handleEdit('${c.id}')" ><img src="../img/edit.png" alt=""></button>
                </td>
            </tr>
    `
    }).join("");
    tableCategories.innerHTML = newCategories;
    // Sau khi vẽ bảng xong, gọi hàm vẽ nút chuyển trang
    renderPagination(arr);
}
//////////Phân trang ///////////
function renderPagination(arr) {
    const paginationContainer = document.getElementById("pagination");
    paginationContainer.innerHTML = "";

    const pageCount = Math.ceil(arr.length / itemsPerPage);
    if (pageCount <= 1) return; // Nếu chỉ có 1 trang thì không hiện nút

    // --- NÚT LÙI (PREVIOUS) ---
    const prevBtn = document.createElement("button");
    prevBtn.innerText = "<";
    prevBtn.classList.add("pagination-btn");
    if (currentPage === 1) prevBtn.disabled = true; // Đang ở trang 1 thì không lùi được
    prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderCategories(categories);
        }
    });
    paginationContainer.appendChild(prevBtn);

    // --- CÁC NÚT SỐ ---
    for (let i = 1; i <= pageCount; i++) {
        const btn = document.createElement("button");
        btn.innerText = i;
        btn.classList.add("pagination-btn");
        if (i === currentPage) btn.classList.add("active");

        btn.addEventListener("click", () => {
            currentPage = i;
            renderCategories(categories);
        });
        paginationContainer.appendChild(btn);
    }

    // --- NÚT TIẾN (NEXT) ---
    const nextBtn = document.createElement("button");
    nextBtn.innerText = ">";
    nextBtn.classList.add("pagination-btn");
    if (currentPage === pageCount) nextBtn.disabled = true; // Trang cuối thì không tiến được
    nextBtn.addEventListener("click", () => {
        if (currentPage < pageCount) {
            currentPage++;
            renderCategories(categories);
        }
    });
    paginationContainer.appendChild(nextBtn);
}
/////Thêm sản phẩm /////
let btnNewlist = document.querySelector(".btnNewlist");
let closeCategory = document.querySelector(".closeCategory");
let cancel = document.querySelector("#cancel");
let add = document.querySelector("#addCategory");
let categoryModel =document.querySelector(".categoryModel");
let codeCategory =document.querySelector(".codeCategory");
let nameCategory = document.querySelector(".nameCategory");
let noInputCode = document.querySelector(".noInputCode");
let noInputName = document.querySelector(".noInputName");
let radio = document.querySelectorAll(".radio");
let formAddProduct = document.getElementById("form-addProduct");
formAddProduct.addEventListener("submit", (event) => {
    event.preventDefault();
    let productIdInput = formAddProduct.productId.value.trim();
    let productNameInput = formAddProduct.productName.value.trim();
    let statusInput = formAddProduct.status.value;

    if(codeCategory.value === "" || nameCategory.value === ""){
        noInputCode.style.display = "flex";
        noInputName.style.display = "flex";
        codeCategory.style.borderColor = "red";
        nameCategory.style.borderColor = "red";
        return;   
    } else{noInputCode.style.display = "none";
      noInputName.style.display = "none";
      codeCategory.style.borderColor = "#D8DAE5";
      nameCategory.style.borderColor = "#D8DAE5";
    } 
    let checkId = categories.some((c) => {
        return c.id === productIdInput;
    })
    if (checkId) {
        alert("Không được nhập trùng mã danh mục!");
        return;
    }

    let checkName = categories.some((c) => {
        return c.productName === productNameInput;
    })
    if (checkName) {
        alert("Không được nhập trùng tên danh mục!");
        return;
    } 

    let newCategory = {
        id: productIdInput,
        productName: productNameInput,
        status: statusInput,
    };
    
    categories.push(newCategory);
    localStorage.setItem("categories", JSON.stringify(categories));
    alert("Thêm mới danh mục thành công!");
    renderCategories(categories);
    categoryModel.style.display = "none";
    formAddProduct.reset();
});
/////Xóa sản phẩm /////
let deleteModel = document.querySelector(".deleteModel");
function handleDelete(id) {
    idToDelete = id; 
    deleteModel.style.display = "flex"; 
    let category = categories.find(c => c.id === id);
    if(category) {
        deleteModel.querySelector("strong").innerText = category.productName;
    }
}
let formDelete = document.getElementById("form-delete");
formDelete.addEventListener("submit", (e) => {
    e.preventDefault(); 
    if (idToDelete) {
        categories = categories.filter((c) => c.id !== idToDelete);      
        localStorage.setItem("categories", JSON.stringify(categories));
        alert("Xoá thành công!");
        const totalPages = Math.ceil(categories.length / itemsPerPage);
        if (currentPage > totalPages && currentPage > 1) {
            currentPage = totalPages;
        }
        renderCategories(categories);       
        deleteModel.style.display = "none";
    }
});

/////Tìm kiếm sản phẩm /////
let inputSearch = document.getElementById("input-search");
inputSearch.addEventListener("input", (event) => {
    let value = inputSearch.value.trim();
    let newArr = categories.filter((c) => {
        return c.productName.includes(value);
    });
    console.log(newArr);
    renderCategories(newArr);
});
////Lọc trạng thái ///
let filterStatus = document.getElementById("filter-status");
filterStatus.addEventListener("change", () => {
let selectedValue = filterStatus.value;
if (selectedValue === "all") {
        renderCategories(categories);
    } else {
        let filteredArr = categories.filter((c) => {
            return c.status === selectedValue;
        });
        renderCategories(filteredArr);
        }
});

/////Cập nhật sản phẩm /////
let updateModel = document.querySelector(".updateModel");
function handleEdit(id) {
    let categoryEdit = categories.find((c) => c.id === id);
    if (categoryEdit) {
        updateModel.style.display = "flex";      
    let formUpdate = document.getElementById ("form-updateProduct");
    formUpdate.productId.value = categoryEdit.id;
    formUpdate.productName.value = categoryEdit.productName;

    if (category.status === "Đang hoạt động") {
        formUpdate.status[0].checked = true;
    } else {
        formUpdate.status[1].checked = true;
    }
}
}
let formUpdate = document.getElementById ("form-updateProduct");
formUpdate.addEventListener("submit", (event) => {
    event.preventDefault();   
    let id = formUpdate.productId.value;
    let newName = formUpdate.productName.value;
    let newStatus = formUpdate.status.value;
    let index = categories.findIndex(c => c.id === id);
    if (index !== -1) {
        categories[index].productName = newName;
        categories[index].status = newStatus;
        localStorage.setItem("categories", JSON.stringify(categories));
        alert("Cập nhật danh mục thành công!");
        renderCategories(categories);
        updateModel.style.display = "none";
    }
});
//////////////Sắp xếp theo tên /////////
let isAscending = true; 

let sortBtn = document.getElementById("sort-name");

sortBtn.addEventListener("click", () => {
    // 1. Đảo ngược trạng thái sắp xếp
    isAscending = !isAscending;

    categories.sort((a, b) => {
        let nameA = a.productName.toLowerCase();
        let nameB = b.productName.toLowerCase();

        if (isAscending) {
            return nameA < nameB ? -1 : 1; 
        } else {
            return nameA > nameB ? -1 : 1; 
        }
    });

    currentPage = 1; 
    renderCategories(categories);
});

////////////////////////
btnNewlist.onclick = function(){
categoryModel.style.display = "flex";
}
closeCategory.onclick = function(){
    categoryModel.style.display = "none";
    codeCategory.value = "";
    nameCategory.value = "";
    noInputCode.style.display = "none";
    noInputName.style.display = "none";
    codeCategory.style.borderColor = "#D8DAE5";
    nameCategory.style.borderColor = "#D8DAE5";
    radio.forEach(radio => radio.checked = false);
}
cancel.onclick = function(){
    categoryModel.style.display = "none";
    codeCategory.value = "";
    nameCategory.value = "";
    noInputCode.style.display = "none";
    noInputName.style.display = "none";
    codeCategory.style.borderColor = "#D8DAE5";
    nameCategory.style.borderColor = "#D8DAE5";
    radio.forEach(radio => radio.checked = false);
  
}
add.onclick = function(){
   if(codeCategory.value === "" || nameCategory.value === ""){
    noInputCode.style.display = "flex";
    noInputName.style.display = "flex";
    codeCategory.style.borderColor = "red";
    nameCategory.style.borderColor = "red";   
} else{noInputCode.style.display = "none";
  noInputName.style.display = "none";
  codeCategory.style.borderColor = "#D8DAE5";
  nameCategory.style.borderColor = "#D8DAE5";
} 
}
///////////update////////////
let closeUpdate = document.querySelector("#closeUpdate");
let cancelUpdate = document.querySelector("#cancelUpdate");
let btnCancel = document.querySelector("#btnCancel");

closeUpdate.onclick = function(){
    updateModel.style.display = "none";
    radio.forEach(radio => radio.checked = false);
}
cancelUpdate.onclick = function(){
    updateModel.style.display = "none";
}

btnCancel.onclick = function(){
    deleteModel.style.display = "none";
}


let btnLogout = document.getElementById("btn-logout");

btnLogout.addEventListener("click", () => {
    if (confirm("Bạn có chắc chắn muốn Logout không ?")) {
        localStorage.removeItem("isLogin");
        location.href ="login.html";
    }
});



renderCategories(categories);