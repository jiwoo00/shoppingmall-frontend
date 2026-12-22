import React, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import { Row, Col, Container } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProductList } from "../../features/product/productSlice";
import ReactPaginate from "react-paginate";

const LandingPage = () => {
  const dispatch = useDispatch();
  const { productList, totalPageNum } = useSelector((state) => state.product);
  const [query, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState({
    page: Number(query.get("page")) || 1,
    name: query.get("name") || "",
  });

  const handlePageClick = ({ selected }) => {
    const nextPage = selected + 1;
    const nextQuery = { ...searchQuery, page: nextPage };
    setSearchQuery(nextQuery);

    const params = { page: String(nextPage) };
    if (nextQuery.name) params.name = nextQuery.name;
    setSearchParams(params);
  };

  useEffect(() => {
    const page = Number(query.get("page")) || 1;
    const name = query.get("name");
    setSearchQuery({ page, name });
    dispatch(getProductList({ page, name }));
  }, [query, dispatch]);

  return (
    <Container>
      <Row>
        {productList?.length > 0 ? (
          productList.map((item) => (
            <Col md={3} sm={12} key={item._id}>
              <ProductCard item={item} />
            </Col>
          ))
        ) : (
          <div className="text-align-center empty-bag">
            {name === "" ? (
              <h2>등록된 상품이 없습니다!</h2>
            ) : (
              <h2>{name}과 일치한 상품이 없습니다!`</h2>
            )}
          </div>
        )}
      </Row>

      <ReactPaginate
        nextLabel="next >"
        onPageChange={handlePageClick}
        pageRangeDisplayed={5}
        pageCount={totalPageNum}
        forcePage={searchQuery.page - 1}
        previousLabel="< previous"
        renderOnZeroPageCount={null}
        pageClassName="page-item"
        pageLinkClassName="page-link"
        previousClassName="page-item"
        previousLinkClassName="page-link"
        nextClassName="page-item"
        nextLinkClassName="page-link"
        breakLabel="..."
        breakClassName="page-item"
        breakLinkClassName="page-link"
        containerClassName="pagination"
        activeClassName="active"
        className="display-center list-style-none"
      />
    </Container>
  );
};

export default LandingPage;
