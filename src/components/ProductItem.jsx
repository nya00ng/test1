// ProductItem props 설명
// product: 화면에 표시할 상품 하나의 정보 객체입니다.
// onEditProduct: 현재 상품을 수정 모드로 바꾸기 위해 실행할 함수입니다.
// onDeleteProduct: 현재 상품을 목록에서 삭제하기 위해 실행할 함수입니다.
function ProductItem({ product, onEditProduct, onDeleteProduct }) {
  return (
    <li className="product-item">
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
          onClick={() => onEditProduct(product)}
        >
          수정
        </button>
        <button
          type="button"
          className="delete-button"
          onClick={() => onDeleteProduct(product.id)}
        >
          삭제
        </button>
      </div>
    </li>
  );
}

export default ProductItem;
