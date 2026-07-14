import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm.jsx";
import ProductList from "./components/ProductList.jsx";
import "./App.css";

const STORAGE_KEY = "react-product-manager-products";

// LocalStorage에 저장된 상품 목록을 안전하게 불러옵니다.
// LocalStorage는 문자열만 저장할 수 있으므로 JSON.parse로 배열 형태로 되돌립니다.
const getSavedProducts = () => {
  const savedProducts = localStorage.getItem(STORAGE_KEY);

  // 저장된 데이터가 없으면 처음 화면은 빈 상품 목록으로 시작합니다.
  if (!savedProducts) {
    return [];
  }

  try {
    const parsedProducts = JSON.parse(savedProducts);

    if (Array.isArray(parsedProducts)) {
      return parsedProducts;
    }

    return [];
  } catch {
    // 저장된 값이 잘못된 JSON이면 앱이 멈추지 않도록 빈 배열을 사용합니다.
    return [];
  }
};

function App() {
  // 상품 목록을 배열로 관리합니다. 처음 실행할 때 LocalStorage에서 저장된 값을 불러옵니다.
  const [products, setProducts] = useState(getSavedProducts);

  // 입력 폼에 작성 중인 값을 객체로 관리합니다.
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    status: "판매중",
  });

  // 입력값 검증 오류 메시지를 필드별로 관리합니다.
  const [formErrors, setFormErrors] = useState({});

  // 앱 전체에서 보여줄 오류 안내 메시지를 관리합니다.
  const [appError, setAppError] = useState("");

  // 상품명으로 상품 목록을 검색하기 위한 상태입니다.
  const [searchTerm, setSearchTerm] = useState("");

  // 선택한 카테고리로 상품 목록을 필터링하기 위한 상태입니다.
  const [selectedCategory, setSelectedCategory] = useState("전체");

  // null이면 상품 추가 모드, 숫자 id가 있으면 상품 수정 모드입니다.
  const [editingId, setEditingId] = useState(null);

  // useEffect는 특정 state가 바뀐 뒤 실행되는 React 기능입니다.
  // 아래 코드는 products가 추가, 수정, 삭제로 변경될 때마다 실행됩니다.
  // LocalStorage에는 문자열만 저장할 수 있으므로 JSON.stringify로 배열을 문자열로 바꿔 저장합니다.
  // 이렇게 저장하면 브라우저를 새로고침해도 상품 목록을 다시 불러올 수 있습니다.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  const filteredProducts = products.filter((product) => {
    const keyword = searchTerm.trim().toLowerCase();
    const productName = String(product.name).toLowerCase();
    const productCategory = String(product.category);
    const matchesName = productName.includes(keyword);
    const matchesCategory =
      selectedCategory === "전체" || productCategory === selectedCategory;

    return matchesName && matchesCategory;
  });

  const categories = [
    ...new Set(
      products
        .map((product) => String(product.category).trim())
        .filter((category) => category !== "")
    ),
  ];

  // 입력 폼을 처음 상태로 되돌릴 때 사용하는 함수입니다.
  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      category: "",
      stock: "",
      status: "판매중",
    });
    setFormErrors({});
  };

  // 입력값이 바뀔 때마다 formData 상태를 수정합니다.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
    setAppError("");

    setFormErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  // 상품 추가와 수정에서 함께 사용하는 입력값 검증 함수입니다.
  const validateProductForm = () => {
    const errors = {};
    const trimmedName = formData.name.trim();
    const price = Number(formData.price);
    const stock = Number(formData.stock);
    const duplicatedProduct = products.find(
      (product) =>
        String(product.name).trim().toLowerCase() ===
          trimmedName.toLowerCase() &&
        product.id !== editingId
    );

    if (trimmedName === "") {
      errors.name = "상품명을 입력해주세요.";
    } else if (trimmedName.length > 30) {
      errors.name = "상품명은 30자 이하로 입력해주세요.";
    } else if (duplicatedProduct) {
      errors.name = "이미 같은 상품명이 등록되어 있습니다.";
    }

    if (formData.price === "" || price <= 0) {
      errors.price = "가격은 0보다 큰 숫자로 입력해주세요.";
    }

    if (formData.stock === "" || stock < 0) {
      errors.stock = "재고 수량은 0 이상의 숫자로 입력해주세요.";
    }

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // 상품 추가 버튼을 눌렀을 때 실행됩니다.
  const handleAddProduct = () => {
    if (!validateProductForm()) {
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: formData.name.trim(),
      price: Number(formData.price),
      category: formData.category.trim(),
      stock: Number(formData.stock),
      status: formData.status,
    };

    setProducts([...products, newProduct]);
    setAppError("");

    // 상품을 추가한 뒤 입력창을 처음 상태로 되돌립니다.
    resetForm();
  };

  // filter는 조건에 맞는 상품만 남긴 새 배열을 만듭니다.
  // 삭제할 상품의 id와 다른 상품만 남기면 해당 상품이 목록에서 사라집니다.
  const handleDeleteProduct = (id) => {
    const targetProduct = products.find((product) => product.id === id);

    if (!targetProduct) {
      setAppError("삭제하려는 상품을 찾을 수 없습니다. 목록을 다시 확인해주세요.");
      return;
    }

    const filteredProducts = products.filter((product) => product.id !== id);
    setProducts(filteredProducts);
    setAppError("");

    if (editingId === id) {
      resetForm();
      setEditingId(null);
    }
  };

  // 수정 버튼을 누르면 선택한 상품 정보를 입력 폼에 채웁니다.
  // 동시에 editingId에 상품 id를 저장해서 수정 중이라는 것을 기억합니다.
  const handleEditProduct = (product) => {
    const targetProduct = products.find((item) => item.id === product.id);

    if (!targetProduct) {
      setAppError("수정하려는 상품을 찾을 수 없습니다. 목록을 다시 확인해주세요.");
      return;
    }

    setEditingId(product.id);
    setFormErrors({});
    setAppError("");
    setFormData({
      name: targetProduct.name,
      price: targetProduct.price,
      category: targetProduct.category,
      stock: targetProduct.stock,
      status: targetProduct.status,
    });
  };

  // 수정 저장 버튼을 눌렀을 때 실행됩니다.
  const handleUpdateProduct = () => {
    if (editingId === null) {
      setAppError("수정 중인 상품이 없습니다. 수정 버튼을 먼저 눌러주세요.");
      return;
    }

    const targetProduct = products.find((product) => product.id === editingId);

    if (!targetProduct) {
      setAppError("수정하려는 상품을 찾을 수 없습니다. 목록을 다시 확인해주세요.");
      resetForm();
      setEditingId(null);
      return;
    }

    if (!validateProductForm()) {
      return;
    }

    // map은 배열의 모든 상품을 하나씩 확인해서 새 배열을 만듭니다.
    // editingId와 id가 같은 상품만 입력 폼의 새 값으로 바꾸고,
    // 나머지 상품은 기존 값을 그대로 유지합니다.
    const updatedProducts = products.map((product) => {
      if (product.id === editingId) {
        return {
          ...product,
          name: formData.name.trim(),
          price: Number(formData.price),
          category: formData.category.trim(),
          stock: Number(formData.stock),
          status: formData.status,
        };
      }

      return product;
    });

    setProducts(updatedProducts);
    setAppError("");
    resetForm();
    setEditingId(null);
  };

  return (
    <main className="app">
      {/* 앱 전체 제목입니다. */}
      <h1>상품 목록 관리</h1>

      <ProductForm
        formData={formData}
        formErrors={formErrors}
        editingId={editingId}
        onChange={handleChange}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
      />

      <ProductList
        products={filteredProducts}
        totalCount={products.length}
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        categories={categories}
        appError={appError}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
        onClearError={() => setAppError("")}
        onEditProduct={handleEditProduct}
        onDeleteProduct={handleDeleteProduct}
      />
    </main>
  );
}

export default App;
