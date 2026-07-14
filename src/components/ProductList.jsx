import ProductItem from "./ProductItem.jsx";
import ProductFilter from "./ProductFilter.jsx";

// ProductList props 설명
// products: 검색 조건이 적용된 뒤 화면에 출력할 상품 배열입니다.
// totalCount: 검색 전 등록된 전체 상품 개수입니다.
// searchTerm: 현재 검색 입력값입니다.
// selectedCategory: 현재 선택된 카테고리 필터 값입니다.
// categories: 선택 박스에 보여줄 카테고리 목록입니다.
// appError: 수정/삭제 등 앱 동작 중 발생한 오류 메시지입니다.
// onSearchChange: 검색어 입력값이 바뀔 때 실행할 함수입니다.
// onCategoryChange: 카테고리 선택값이 바뀔 때 실행할 함수입니다.
// onClearError: 앱 오류 메시지를 닫을 때 실행할 함수입니다.
// onEditProduct: 상품 수정 버튼을 눌렀을 때 실행할 함수입니다.
// onDeleteProduct: 상품 삭제 버튼을 눌렀을 때 실행할 함수입니다.
function ProductList({
  products,
  totalCount,
  searchTerm,
  selectedCategory,
  categories,
  appError,
  onSearchChange,
  onCategoryChange,
  onClearError,
  onEditProduct,
  onDeleteProduct,
}) {
  const hasNoProducts = totalCount === 0;
  const hasNoSearchResults = totalCount > 0 && products.length === 0;

  return (
    <section className="list-section">
      <h2>상품 목록</h2>

      {appError && (
        <div className="app-error-message">
          <span>{appError}</span>
          <button type="button" onClick={onClearError}>
            닫기
          </button>
        </div>
      )}

      <ProductFilter
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        categories={categories}
        totalCount={totalCount}
        visibleCount={products.length}
        onSearchChange={onSearchChange}
        onCategoryChange={onCategoryChange}
      />

      {hasNoProducts ? (
        <p className="empty-message">아직 등록된 상품이 없습니다.</p>
      ) : hasNoSearchResults ? (
        <p className="empty-message">조건에 맞는 상품이 없습니다.</p>
      ) : (
        <ul className="product-list">
          {products.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              onEditProduct={onEditProduct}
              onDeleteProduct={onDeleteProduct}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default ProductList;
