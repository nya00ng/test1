import { useEffect, useState } from "react";
import "./App.css";

const STORAGE_KEY = "react-product-manager-products";

// LocalStorage에 저장된 상품 목록을 안전하게 불러옵니다.
const getSavedProducts = () => {
  const savedProducts = localStorage.getItem(STORAGE_KEY);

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

  // null이면 상품 추가 모드, 숫자 id가 있으면 상품 수정 모드입니다.
  const [editingId, setEditingId] = useState(null);

  // products가 바뀔 때마다 LocalStorage에 최신 상품 목록을 저장합니다.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  // 입력 폼을 처음 상태로 되돌릴 때 사용하는 함수입니다.
  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      category: "",
      stock: "",
      status: "판매중",
    });
  };

  // 입력값이 바뀔 때마다 formData 상태를 수정합니다.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // 상품 추가와 수정에서 함께 사용하는 입력값 검증 함수입니다.
  const validateProductForm = () => {
    const price = Number(formData.price);
    const stock = Number(formData.stock);

    if (formData.name.trim() === "") {
      alert("상품명을 입력해주세요.");
      return false;
    }

    if (formData.price === "" || price <= 0) {
      alert("가격은 0보다 큰 숫자로 입력해주세요.");
      return false;
    }

    if (stock < 0) {
      alert("재고 수량은 음수로 입력할 수 없습니다.");
      return false;
    }

    return true;
  };

  // 상품 추가 버튼을 눌렀을 때 실행됩니다.
  const handleAddProduct = () => {
    if (!validateProductForm()) {
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: formData.name,
      price: Number(formData.price),
      category: formData.category,
      stock: Number(formData.stock),
      status: formData.status,
    };

    setProducts([...products, newProduct]);

    // 상품을 추가한 뒤 입력창을 처음 상태로 되돌립니다.
    resetForm();
  };

  // filter는 조건에 맞는 상품만 남긴 새 배열을 만듭니다.
  // 삭제할 상품의 id와 다른 상품만 남기면 해당 상품이 목록에서 사라집니다.
  const handleDeleteProduct = (id) => {
    const filteredProducts = products.filter((product) => product.id !== id);
    setProducts(filteredProducts);

    if (editingId === id) {
      resetForm();
      setEditingId(null);
    }
  };

  // 수정 버튼을 누르면 선택한 상품 정보를 입력 폼에 채웁니다.
  // 동시에 editingId에 상품 id를 저장해서 수정 중이라는 것을 기억합니다.
  const handleEditProduct = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock,
      status: product.status,
    });
  };

  // 수정 저장 버튼을 눌렀을 때 실행됩니다.
  const handleUpdateProduct = () => {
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
          name: formData.name,
          price: Number(formData.price),
          category: formData.category,
          stock: Number(formData.stock),
          status: formData.status,
        };
      }

      return product;
    });

    setProducts(updatedProducts);
    resetForm();
    setEditingId(null);
  };

  return (
    <main className="app">
      {/* 앱 전체 제목입니다. */}
      <h1>상품 목록 관리</h1>

      <section className="form-section">
        <h2>상품 입력 폼</h2>

        <form className="product-form">
          <div className="form-group">
            <label htmlFor="name">상품명</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="예: 무선 마우스"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">가격</label>
            <input
              id="price"
              name="price"
              type="number"
              placeholder="예: 25000"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">카테고리</label>
            <input
              id="category"
              name="category"
              type="text"
              placeholder="예: 전자기기"
              value={formData.category}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">재고 수량</label>
            <input
              id="stock"
              name="stock"
              type="number"
              placeholder="예: 10"
              value={formData.stock}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">판매 상태</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="판매중">판매중</option>
              <option value="품절">품절</option>
              <option value="판매중지">판매중지</option>
            </select>
          </div>

          <button
            type="button"
            className="add-button"
            onClick={editingId === null ? handleAddProduct : handleUpdateProduct}
          >
            {editingId === null ? "상품 추가" : "수정 저장"}
          </button>
        </form>
      </section>

      <section className="list-section">
        <h2>상품 목록</h2>

        {products.length === 0 ? (
          // 등록된 상품이 없을 때 보여줄 안내 문구입니다.
          <p className="empty-message">아직 등록된 상품이 없습니다.</p>
        ) : (
          <ul className="product-list">
            {products.map((product) => (
              <li key={product.id} className="product-item">
                <div>
                  <strong>{product.name}</strong>
                  <p>
                    {product.category || "카테고리 없음"} / {product.status}
                  </p>
                </div>

                <div className="product-info">
                  <span>{product.price.toLocaleString()}원</span>
                  <span>재고 {product.stock}개</span>
                  <button
                    type="button"
                    className="edit-button"
                    onClick={() => handleEditProduct(product)}
                  >
                    수정
                  </button>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    삭제
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
