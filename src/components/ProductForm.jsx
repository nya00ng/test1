// ProductForm props 설명
// formData: 입력 폼에 표시할 상품 정보 객체입니다.
// formErrors: 입력값이 잘못되었을 때 필드별 오류 메시지를 담은 객체입니다.
// editingId: null이면 추가 모드, 값이 있으면 수정 모드입니다.
// onChange: 입력값이 바뀔 때 App.jsx의 formData를 수정하는 함수입니다.
// onAddProduct: 상품 추가 버튼을 눌렀을 때 실행할 함수입니다.
// onUpdateProduct: 수정 저장 버튼을 눌렀을 때 실행할 함수입니다.
function ProductForm({
  formData,
  formErrors,
  editingId,
  onChange,
  onAddProduct,
  onUpdateProduct,
}) {
  const isEditing = editingId !== null;

  return (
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
            onChange={onChange}
            className={formErrors.name ? "input-error" : ""}
          />
          {formErrors.name && <p className="error-message">{formErrors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="price">가격</label>
          <input
            id="price"
            name="price"
            type="number"
            placeholder="예: 25000"
            value={formData.price}
            onChange={onChange}
            className={formErrors.price ? "input-error" : ""}
          />
          {formErrors.price && (
            <p className="error-message">{formErrors.price}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="category">카테고리</label>
          <input
            id="category"
            name="category"
            type="text"
            placeholder="예: 전자기기"
            value={formData.category}
            onChange={onChange}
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
            onChange={onChange}
            className={formErrors.stock ? "input-error" : ""}
          />
          {formErrors.stock && (
            <p className="error-message">{formErrors.stock}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="status">판매 상태</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={onChange}
          >
            <option value="판매중">판매중</option>
            <option value="품절">품절</option>
            <option value="판매중지">판매중지</option>
          </select>
        </div>

        <button
          type="button"
          className="add-button"
          onClick={isEditing ? onUpdateProduct : onAddProduct}
        >
          {isEditing ? "수정 저장" : "상품 추가"}
        </button>
      </form>
    </section>
  );
}

export default ProductForm;
