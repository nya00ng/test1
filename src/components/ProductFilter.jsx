// ProductFilter props 설명
// searchTerm: 상품명 검색 입력값입니다.
// selectedCategory: 현재 선택된 카테고리 값입니다.
// categories: 등록된 상품에서 뽑아낸 카테고리 목록입니다.
// totalCount: 전체 상품 개수입니다.
// visibleCount: 검색과 필터 적용 후 화면에 보이는 상품 개수입니다.
// onSearchChange: 검색어가 바뀔 때 App.jsx의 searchTerm을 수정하는 함수입니다.
// onCategoryChange: 카테고리 선택값이 바뀔 때 App.jsx의 selectedCategory를 수정하는 함수입니다.
function ProductFilter({
  searchTerm,
  selectedCategory,
  categories,
  totalCount,
  visibleCount,
  onSearchChange,
  onCategoryChange,
}) {
  return (
    <div className="product-filter">
      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="search">상품명 검색</label>
          <input
            id="search"
            type="text"
            placeholder="상품명을 입력하세요"
            value={searchTerm}
            onChange={onSearchChange}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category-filter">카테고리 필터</label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={onCategoryChange}
          >
            <option value="전체">전체</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="product-count">
        전체 {totalCount}개 / 현재 표시 {visibleCount}개
      </p>
    </div>
  );
}

export default ProductFilter;
