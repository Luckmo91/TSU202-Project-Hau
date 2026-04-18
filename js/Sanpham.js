///Phân trang ///
let currentPage = 1;  
const itemsPerPage = 8;
//Tạo dữ liệu///
let products = JSON.parse(localStorage.getItem("products"));
if (!products){
    products = [
        {id:"SP001", productName:"Iphone12 Pro", price:"12.000.000" , number:10 , discount:"0%" , status:"Đang hoạt động"},
        {id:"SP002", productName:"Samsung Galaxy X20", price:"21.000.000" , number:100 , discount:"5%" , status:"Ngừng hoạt động"},
        {id:"SP003", productName:"Iphone8 Plus", price:"5.000.000" , number:10 , discount:"0%" , status:"Đang hoạt động"},
        {id:"SP004", productName:"Iphone14 Pro max", price:"25.000.000" , number:20 , discount:"2%" , status:"Ngừng hoạt động"},
        {id:"SP005", productName:"OppoX3", price:"2.000.000" , number:10 , discount:"5%" , status:"Ngừng hoạt động"},
        {id:"SP006", productName:"Iphone16", price:"20.000.000" , number:20 , discount:"3%" , status:"Ngừng hoạt động"},
        {id:"SP007", productName:"Iphone7 Plus", price:"4.000.000" , number:10 , discount:"4%" , status:"Đang hoạt động"},
        {id:"SP008", productName:"Samsung S20 Ultra", price:"30.000.000" , number:15 , discount:"2%" , status:"Ngừng hoạt động"},
        {id:"SP009", productName:"Iphone17", price:"20.000.000" , number:5 , discount:"1%" , status:"Ngừng hoạt động"},
        {id:"SP010", productName:"Iphone17 Promax", price:"30.000.000" , number:15 , discount:"2%" , status:"Đang hoạt động"},
    ];
}
localStorage.setItem("products",JSON.stringify(products));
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
                <td>${c.price}</td>
                <td>${c.number}</td>
                <td>${c.discount}</td>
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
            renderCategories(products);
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
            renderCategories(products);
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
            renderCategories(products);
        }
    });
    paginationContainer.appendChild(nextBtn);
}
/////Thêm sản phẩm /////
let btnNewlist = document.querySelector(".btnNewlist");
let closeCategory = document.querySelector(".closeCategory");
let cancel = document.querySelector("#cancel");
let categoryModel =document.querySelector(".categoryModel");
let codeCategory =document.querySelector(".codeCategory");
let nameCategory = document.querySelector(".nameCategory");
let noInputCode = document.querySelector(".noInputCode");
let noInputName = document.querySelector(".noInputName");
let radio = document.querySelectorAll(".radio");
let phoneCategory = document.querySelector(".phoneCategory");
let itemSelect = document.querySelector(".itemSelect");
let priceSelect = document.querySelector(".priceSelect");
let discountSelect = document.querySelector(".discountSelect");
let formAddProduct = document.getElementById("form-addProduct");

formAddProduct.addEventListener("submit", (event) => {
    event.preventDefault();
    let productIdInput = formAddProduct.productId.value.trim();
    let productNameInput = formAddProduct.productName.value.trim();
    let itemNumber = Number(formAddProduct.itemNumber.value);
    let itemPrice = formAddProduct.itemPrice.value;
    let itemDiscount = formAddProduct.itemDiscount.value;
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
    let checkId = products.some((c) => {
        return c.id === productIdInput;
    })
    if (checkId) {
        alert("Không được nhập trùng mã sản phẩm!");
        return;
    }

   
    let newProducts = {
        id: productIdInput,
        productName: productNameInput,
        price: itemPrice,
        number: itemNumber,
        discount: itemDiscount,
        status: statusInput,
    };

    products.push(newProducts);
    localStorage.setItem("products", JSON.stringify(products));
    alert("Thêm mới sản phẩm thành công!");
    renderCategories(products);
    categoryModel.style.display = "none";
    formAddProduct.reset();
});
/////Xóa sản phẩm /////
let deleteModel = document.querySelector(".deleteModel");
function handleDelete(id) {
    idToDelete = id;
    deleteModel.style.display = "flex"; 
    let product = products.find(c => c.id === id);
    if(product) {
        deleteModel.querySelector("strong").innerText = product.productName;
    }
}
let formDelete = document.getElementById("form-delete");
formDelete.addEventListener("submit", (e) => {
    e.preventDefault(); 
    if (idToDelete) {
        products = products.filter((c) => c.id !== idToDelete);      
        localStorage.setItem("products", JSON.stringify(products));
        alert("Xoá thành công!");
        const totalPages = Math.ceil(products.length / itemsPerPage);
        if (currentPage > totalPages && currentPage > 1) {
            currentPage = totalPages;
        }
        renderCategories(products);
        deleteModel.style.display = "none";
    }
});



/////Tìm kiếm sản phẩm /////
let inputSearch = document.getElementById("input-search");
inputSearch.addEventListener("input", (event) => {
    let value = inputSearch.value.trim();
    let newArr = products.filter((c) => {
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
        renderCategories(products);
    } else {
        let filteredArr = products.filter((c) => {
            return c.status === selectedValue;
        });
        renderCategories(filteredArr);
        }
});
/////Cập nhật sản phẩm /////
let codeUpdate =document.querySelector(".codeUpdate");
let nameUpdate = document.querySelector(".nameUpdate");
let noUpdateCode = document.querySelector(".noUpdateCode");
let noUpdateName= document.querySelector(".noUpdateName");
let updateModel = document.querySelector(".updateModel");

function handleEdit(id) {
    let productEdit = products.find((c) => c.id === id);
    if (productEdit) {
        updateModel.style.display = "flex";      
        formUpdate.productId.value = productEdit.id;
        formUpdate.productName.value = productEdit.productName;
        formUpdate.itemPrice.value = productEdit.price;
        formUpdate.itemNumber.value = productEdit.number;
        formUpdate.itemDiscount.value = productEdit.discount;
    }
}
let formUpdate = document.getElementById ("form-updateProduct");
formUpdate.addEventListener("submit", (event) => {
    event.preventDefault();   
    let id = formUpdate.productId.value;
    let newName = formUpdate.productName.value;
    let newPrice = formUpdate.itemPrice.value;
    let newNumber = Number(formUpdate.itemNumber.value);
    let newDiscount = formUpdate.itemDiscount.value;
    let newStatus = formUpdate.status.value;

    if(newName === "" || id === ""){
        noUpdateCode.style.display = "flex";
        noUpdateName.style.display = "flex";
        codeUpdate.style.borderColor = "red";
        nameUpdate.style.borderColor = "red";
        return;   
    } else{noUpdateCode.style.display = "none";
      noUpdateName.style.display = "none";
      codeUpdate.style.borderColor = "#D8DAE5";
      nameUpdate.style.borderColor = "#D8DAE5";
    } 

    let index = products.findIndex(c => c.id === id);
    if (index !== -1) {
        products[index].productName = newName;
        products[index].productId = id ;
        products[index].price = newPrice ;
        products[index].number = newNumber ;
        products[index].discount = newDiscount ;
        products[index].status = newStatus;
        localStorage.setItem("products", JSON.stringify(products));
        alert("Cập nhật sản phẩm thành công!");
        renderCategories(products);
        updateModel.style.display = "none";
    }
});

/////////////////////////////////////

btnNewlist.onclick = function(){
   categoryModel.style.display = "flex";
}
closeCategory.onclick = function(){
    categoryModel.style.display = "none";
    codeCategory.value = "";
    nameCategory.value = "";
    phoneCategory.value = "";
    itemSelect.value = "";
    priceSelect.value = "";
    discountSelect.value = "";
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
    phoneCategory.value = "";
    itemSelect.value = "";
    priceSelect.value = "";
    discountSelect.value = "";
    codeCategory.style.borderColor = "#D8DAE5";
    nameCategory.style.borderColor = "#D8DAE5";
    radio.forEach(radio => radio.checked = false);
}

let closeUpdate = document.querySelector("#closeUpdate");
let cancelUpdate = document.querySelector("#cancelUpdate");
let btnCancel = document.querySelector("#btnCancel");

closeUpdate.onclick = function(){
    updateModel.style.display = "none";
    radio.forEach(radio => radio.checked = false);
    noUpdateCode.style.display = "none";
    noUpdateName.style.display = "none";
    codeUpdate.style.borderColor = "#D8DAE5";
    nameUpdate.style.borderColor = "#D8DAE5";
}
cancelUpdate.onclick = function(){
    updateModel.style.display = "none";
    noUpdateCode.style.display = "none";
    noUpdateName.style.display = "none";
    codeUpdate.style.borderColor = "#D8DAE5";
    nameUpdate.style.borderColor = "#D8DAE5";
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

renderCategories(products);