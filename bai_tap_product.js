// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products
const products = [
    new Product(1, "ThinkPad X1 Carbon", 45000000, 10, "Laptop", true),
    new Product(2, "Dell XPS 13", 35000000, 5, "Laptop", true),
    new Product(3, "MacBook Pro M3", 50000000, 0, "Laptop", false),
    new Product(4, "Logitech MX Master 3S", 2500000, 20, "Accessories", true),
    new Product(5, "Keychron Q1 Pro", 4000000, 15, "Accessories", true),
    new Product(6, "Sony WH-1000XM5", 8000000, 8, "Accessories", true),
    new Product(7, "Samsung Galaxy S24", 28000000, 0, "Smartphone", false) 
];

console.log("--- Câu 2: Mảng products ---");
console.log(products);

// Câu 3: Tạo mảng mới chỉ chứa name, price
const nameAndPrice = products.map(p => ({
    name: p.name,
    price: p.price
}));

console.log("\n--- Câu 3: Mảng name và price ---");
console.log(nameAndPrice);

// Câu 4: Lọc các sản phẩm còn hàng (quantity > 0)
const inStockProducts = products.filter(p => p.quantity > 0);

console.log("\n--- Câu 4: Sản phẩm còn hàng ---");
console.log(inStockProducts);

// Câu 5: Kiểm tra có ít nhất một sản phẩm giá trên 30.000.000 không
const hasExpensiveProduct = products.some(p => p.price > 30000000);

console.log("\n--- Câu 5: Có sản phẩm giá trên 30.000.000 không? ---");
console.log(hasExpensiveProduct ? "Có" : "Không");

// Câu 6: Kiểm tra tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán không
// Lưu ý: Đề bài ghi isAvailable = true, nhưng cũng dùng từ "đang được bán". 
// Ta sẽ lọc danh mục Accessories trước, sau đó kiểm tra every.
const accessories = products.filter(p => p.category === "Accessories");
const allAccessoriesAvailable = accessories.every(p => p.isAvailable === true);

console.log("\n--- Câu 6: Tất cả phụ kiện (Accessories) có đang bán không? ---");
console.log(allAccessoriesAvailable ? "Có" : "Không");

// Câu 7: Tính tổng giá trị kho hàng (price * quantity)
const totalInventoryValue = products.reduce((total, p) => {
    return total + (p.price * p.quantity);
}, 0);

console.log("\n--- Câu 7: Tổng giá trị kho hàng ---");
console.log(new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalInventoryValue));

// Câu 8: Dùng for...of in ra: Tên - Danh mục - Trạng thái
console.log("\n--- Câu 8: Duyệt mảng for...of ---");
for (const p of products) {
    // Trạng thái: isAvailable ? "Đang bán" : "Ngừng bán" (hoặc hiển thị true/false tuỳ ý, ở đây mình làm cho đẹp)
    const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${p.name} - ${p.category} - ${status}`);
}

// Câu 9: Dùng for...in để in ra tên thuộc tính và giá trị tương ứng
// Đề bài likely muốn loop qua 1 object đại diện. Ta sẽ lấy sản phẩm đầu tiên làm ví dụ.
console.log("\n--- Câu 9: Duyệt for...in (Ví dụ với sản phẩm đầu tiên) ---");
const firstProduct = products[0];
for (const key in firstProduct) {
    console.log(`${key}: ${firstProduct[key]}`);
}

// Câu 10: Lấy danh sách tên các sản phẩm đang bán (isAvailable) VÀ còn hàng (quantity > 0)
// Cách hiểu: "đang bán và còn hàng" -> isAvailable === true && quantity > 0
const activeAndInStockNames = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);

console.log("\n--- Câu 10: Tên sản phẩm đang bán và còn hàng ---");
console.log(activeAndInStockNames);
