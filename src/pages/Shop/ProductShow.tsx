import { useEffect, useMemo, useRef } from "react";
import { Link } from 'react-router-dom';
import SectionComment from "../../components/SectionComment/SectionComment";
import ShopBreadcrumb from "../../components/Shop/ShopBreadcrumb";
import QuickView from "../../components/QuickView/QuickView";
import ShopPrimarySidebar from "../../components/Shop/ShopPrimarySidebar";
import Countdown from "../../components/Offer/Countdown";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setPage } from "../../store/slices/paginationSlice";
import { setProductsPerPage, toggleShowBy, closeShowBy, setSortByValue, toggleSortBy, closeSortBy } from "../../store/slices/shopUiSlice";


const ProductsList = [
    {
        title: "Seeds of Change Organic Quinoe",
        category: "Snack",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-1-1.jpg",
        hover_img: "assets/imgs/shop/product-1-2.jpg",
        sale_price: "28.85",
        regular_price: "32.8",
        rating: "4.0",
        badges: "Hot",
        badges_color: "hot",
    },
    {
        title: "All Natural Italian-Style Chicken Meatballs",
        category: "Hodo Foods",
        vendor: "Stouffer",
        default_img: "assets/imgs/shop/product-2-1.jpg",
        hover_img: "assets/imgs/shop/product-2-2.jpg",
        sale_price: "52.85",
        regular_price: "55.8",
        rating: "3.5",
        badges: "Sale",
        badges_color: "sale",
    },
    {
        title: "Angie’s Boomchickapop Sweet & Salty",
        category: "Snack",
        vendor: "StarKist",
        default_img: "assets/imgs/shop/product-3-1.jpg",
        hover_img: "assets/imgs/shop/product-3-2.jpg",
        sale_price: "48.85",
        regular_price: "52.8",
        rating: "4.0",
        badges: "New",
        badges_color: "new",
    },
    {
        title: "Foster Farms Takeout Crispy Classic",
        category: "Vegetables",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-4-1.jpg",
        hover_img: "assets/imgs/shop/product-4-2.jpg",
        sale_price: "17.85",
        regular_price: "19.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Blue Diamond Almonds Lightly",
        category: "Pet Foods",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-5-1.jpg",
        hover_img: "assets/imgs/shop/product-5-2.jpg",
        sale_price: "23.85",
        regular_price: "25.8",
        rating: "4.0",
        badges: "-14%",
        badges_color: "best",
    },
    {
        title: "Chobani Complete Vanilla Greek",
        category: "Hodo Foods",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-6-1.jpg",
        hover_img: "assets/imgs/shop/product-6-2.jpg",
        sale_price: "54.85",
        regular_price: "55.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Canada Dry Ginger Ale – 2 L Bottle",
        category: "Meats",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-7-1.jpg",
        hover_img: "assets/imgs/shop/product-7-2.jpg",
        sale_price: "32.85",
        regular_price: "33.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Encore Seafoods Stuffed Alaskan",
        category: "Snack",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-8-1.jpg",
        hover_img: "assets/imgs/shop/product-8-2.jpg",
        sale_price: "35.85",
        regular_price: "37.8",
        rating: "4.0",
        badges: "Sale",
        badges_color: "sale",
    },
    {
        title: "Gorton’s Beer Battered Fish Fillets",
        category: "Coffes",
        vendor: "Old El Paso",
        default_img: "assets/imgs/shop/product-9-1.jpg",
        hover_img: "assets/imgs/shop/product-9-2.jpg",
        sale_price: "23.85",
        regular_price: "25.8",
        rating: "4.0",
        badges: "Hot",
        badges_color: "hot",
    },
    {
        title: "Haagen-Dazs Caramel Cone Ice Cream",
        category: "Cream",
        vendor: "Tyson",
        default_img: "assets/imgs/shop/product-10-1.jpg",
        hover_img: "assets/imgs/shop/product-10-2.jpg",
        sale_price: "22.85",
        regular_price: "24.8",
        rating: "2.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Seeds of Change Organic Quinoe",
        category: "Snack",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-1-1.jpg",
        hover_img: "assets/imgs/shop/product-1-2.jpg",
        sale_price: "28.85",
        regular_price: "32.8",
        rating: "4.0",
        badges: "Hot",
        badges_color: "hot",
    },
    {
        title: "All Natural Italian-Style Chicken Meatballs",
        category: "Hodo Foods",
        vendor: "Stouffer",
        default_img: "assets/imgs/shop/product-2-1.jpg",
        hover_img: "assets/imgs/shop/product-2-2.jpg",
        sale_price: "52.85",
        regular_price: "55.8",
        rating: "3.5",
        badges: "Sale",
        badges_color: "sale",
    },
    {
        title: "Angie’s Boomchickapop Sweet & Salty",
        category: "Snack",
        vendor: "StarKist",
        default_img: "assets/imgs/shop/product-3-1.jpg",
        hover_img: "assets/imgs/shop/product-3-2.jpg",
        sale_price: "48.85",
        regular_price: "52.8",
        rating: "4.0",
        badges: "New",
        badges_color: "new",
    },
    {
        title: "Foster Farms Takeout Crispy Classic",
        category: "Vegetables",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-4-1.jpg",
        hover_img: "assets/imgs/shop/product-4-2.jpg",
        sale_price: "17.85",
        regular_price: "19.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Blue Diamond Almonds Lightly",
        category: "Pet Foods",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-5-1.jpg",
        hover_img: "assets/imgs/shop/product-5-2.jpg",
        sale_price: "23.85",
        regular_price: "25.8",
        rating: "4.0",
        badges: "-14%",
        badges_color: "best",
    },
    {
        title: "Chobani Complete Vanilla Greek",
        category: "Hodo Foods",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-6-1.jpg",
        hover_img: "assets/imgs/shop/product-6-2.jpg",
        sale_price: "54.85",
        regular_price: "55.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Canada Dry Ginger Ale – 2 L Bottle",
        category: "Meats",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-7-1.jpg",
        hover_img: "assets/imgs/shop/product-7-2.jpg",
        sale_price: "32.85",
        regular_price: "33.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Encore Seafoods Stuffed Alaskan",
        category: "Snack",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-8-1.jpg",
        hover_img: "assets/imgs/shop/product-8-2.jpg",
        sale_price: "35.85",
        regular_price: "37.8",
        rating: "4.0",
        badges: "Sale",
        badges_color: "sale",
    },
    {
        title: "Gorton’s Beer Battered Fish Fillets",
        category: "Coffes",
        vendor: "Old El Paso",
        default_img: "assets/imgs/shop/product-9-1.jpg",
        hover_img: "assets/imgs/shop/product-9-2.jpg",
        sale_price: "23.85",
        regular_price: "25.8",
        rating: "4.0",
        badges: "Hot",
        badges_color: "hot",
    },
    {
        title: "Haagen-Dazs Caramel Cone Ice Cream",
        category: "Cream",
        vendor: "Tyson",
        default_img: "assets/imgs/shop/product-10-1.jpg",
        hover_img: "assets/imgs/shop/product-10-2.jpg",
        sale_price: "22.85",
        regular_price: "24.8",
        rating: "2.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Seeds of Change Organic Quinoe",
        category: "Snack",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-1-1.jpg",
        hover_img: "assets/imgs/shop/product-1-2.jpg",
        sale_price: "28.85",
        regular_price: "32.8",
        rating: "4.0",
        badges: "Hot",
        badges_color: "hot",
    },
    {
        title: "All Natural Italian-Style Chicken Meatballs",
        category: "Hodo Foods",
        vendor: "Stouffer",
        default_img: "assets/imgs/shop/product-2-1.jpg",
        hover_img: "assets/imgs/shop/product-2-2.jpg",
        sale_price: "52.85",
        regular_price: "55.8",
        rating: "3.5",
        badges: "Sale",
        badges_color: "sale",
    },
    {
        title: "Angie’s Boomchickapop Sweet & Salty",
        category: "Snack",
        vendor: "StarKist",
        default_img: "assets/imgs/shop/product-3-1.jpg",
        hover_img: "assets/imgs/shop/product-3-2.jpg",
        sale_price: "48.85",
        regular_price: "52.8",
        rating: "4.0",
        badges: "New",
        badges_color: "new",
    },
    {
        title: "Foster Farms Takeout Crispy Classic",
        category: "Vegetables",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-4-1.jpg",
        hover_img: "assets/imgs/shop/product-4-2.jpg",
        sale_price: "17.85",
        regular_price: "19.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Blue Diamond Almonds Lightly",
        category: "Pet Foods",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-5-1.jpg",
        hover_img: "assets/imgs/shop/product-5-2.jpg",
        sale_price: "23.85",
        regular_price: "25.8",
        rating: "4.0",
        badges: "-14%",
        badges_color: "best",
    },
    {
        title: "Chobani Complete Vanilla Greek",
        category: "Hodo Foods",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-6-1.jpg",
        hover_img: "assets/imgs/shop/product-6-2.jpg",
        sale_price: "54.85",
        regular_price: "55.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Canada Dry Ginger Ale – 2 L Bottle",
        category: "Meats",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-7-1.jpg",
        hover_img: "assets/imgs/shop/product-7-2.jpg",
        sale_price: "32.85",
        regular_price: "33.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Encore Seafoods Stuffed Alaskan",
        category: "Snack",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-8-1.jpg",
        hover_img: "assets/imgs/shop/product-8-2.jpg",
        sale_price: "35.85",
        regular_price: "37.8",
        rating: "4.0",
        badges: "Sale",
        badges_color: "sale",
    },
    {
        title: "Gorton’s Beer Battered Fish Fillets",
        category: "Coffes",
        vendor: "Old El Paso",
        default_img: "assets/imgs/shop/product-9-1.jpg",
        hover_img: "assets/imgs/shop/product-9-2.jpg",
        sale_price: "23.85",
        regular_price: "25.8",
        rating: "4.0",
        badges: "Hot",
        badges_color: "hot",
    },
    {
        title: "Haagen-Dazs Caramel Cone Ice Cream",
        category: "Cream",
        vendor: "Tyson",
        default_img: "assets/imgs/shop/product-10-1.jpg",
        hover_img: "assets/imgs/shop/product-10-2.jpg",
        sale_price: "22.85",
        regular_price: "24.8",
        rating: "2.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Seeds of Change Organic Quinoe",
        category: "Snack",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-1-1.jpg",
        hover_img: "assets/imgs/shop/product-1-2.jpg",
        sale_price: "28.85",
        regular_price: "32.8",
        rating: "4.0",
        badges: "Hot",
        badges_color: "hot",
    },
    {
        title: "All Natural Italian-Style Chicken Meatballs",
        category: "Hodo Foods",
        vendor: "Stouffer",
        default_img: "assets/imgs/shop/product-2-1.jpg",
        hover_img: "assets/imgs/shop/product-2-2.jpg",
        sale_price: "52.85",
        regular_price: "55.8",
        rating: "3.5",
        badges: "Sale",
        badges_color: "sale",
    },
    {
        title: "Angie’s Boomchickapop Sweet & Salty",
        category: "Snack",
        vendor: "StarKist",
        default_img: "assets/imgs/shop/product-3-1.jpg",
        hover_img: "assets/imgs/shop/product-3-2.jpg",
        sale_price: "48.85",
        regular_price: "52.8",
        rating: "4.0",
        badges: "New",
        badges_color: "new",
    },
    {
        title: "Foster Farms Takeout Crispy Classic",
        category: "Vegetables",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-4-1.jpg",
        hover_img: "assets/imgs/shop/product-4-2.jpg",
        sale_price: "17.85",
        regular_price: "19.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Blue Diamond Almonds Lightly",
        category: "Pet Foods",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-5-1.jpg",
        hover_img: "assets/imgs/shop/product-5-2.jpg",
        sale_price: "23.85",
        regular_price: "25.8",
        rating: "4.0",
        badges: "-14%",
        badges_color: "best",
    },
    {
        title: "Chobani Complete Vanilla Greek",
        category: "Hodo Foods",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-6-1.jpg",
        hover_img: "assets/imgs/shop/product-6-2.jpg",
        sale_price: "54.85",
        regular_price: "55.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Canada Dry Ginger Ale – 2 L Bottle",
        category: "Meats",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-7-1.jpg",
        hover_img: "assets/imgs/shop/product-7-2.jpg",
        sale_price: "32.85",
        regular_price: "33.8",
        rating: "4.0",
        badges: "",
        badges_color: "",
    },
    {
        title: "Encore Seafoods Stuffed Alaskan",
        category: "Snack",
        vendor: "NestFood",
        default_img: "assets/imgs/shop/product-8-1.jpg",
        hover_img: "assets/imgs/shop/product-8-2.jpg",
        sale_price: "35.85",
        regular_price: "37.8",
        rating: "4.0",
        badges: "Sale",
        badges_color: "sale",
    },
    {
        title: "Gorton’s Beer Battered Fish Fillets",
        category: "Coffes",
        vendor: "Old El Paso",
        default_img: "assets/imgs/shop/product-9-1.jpg",
        hover_img: "assets/imgs/shop/product-9-2.jpg",
        sale_price: "23.85",
        regular_price: "25.8",
        rating: "4.0",
        badges: "Hot",
        badges_color: "hot",
    },
    {
        title: "Haagen-Dazs Caramel Cone Ice Cream",
        category: "Cream",
        vendor: "Tyson",
        default_img: "assets/imgs/shop/product-10-1.jpg",
        hover_img: "assets/imgs/shop/product-10-2.jpg",
        sale_price: "22.85",
        regular_price: "24.8",
        rating: "2.0",
        badges: "",
        badges_color: "",
    },
];

const ProductShow = () => {

    const currentPage = useAppSelector((state) => state.pagination.productShow);
    const dispatch = useAppDispatch();

    // "perPage" holds whatever the user picked in the dropdown: 20 / 40 / 60 / 80 / "All"
    const perPage = useAppSelector((state) => state.shopUi.productsPerPage);

    // Currently selected "Sort by" option: Featured / Price: Low to High / etc.
    const sortByValue = useAppSelector((state) => state.shopUi.sortByValue);

    // Sort a copy of the list so the original ProductsList array (and its
    // original order, used by "Featured") is never mutated.
    const sortedProducts = useMemo(() => {
        const withIndex = ProductsList.map((product, index) => ({ product, index }));

        switch (sortByValue) {
            case "Price: Low to High":
                withIndex.sort(
                    (a, b) => parseFloat(a.product.sale_price) - parseFloat(b.product.sale_price)
                );
                break;
            case "Price: High to Low":
                withIndex.sort(
                    (a, b) => parseFloat(b.product.sale_price) - parseFloat(a.product.sale_price)
                );
                break;
            case "Avg. Rating":
                withIndex.sort(
                    (a, b) => parseFloat(b.product.rating) - parseFloat(a.product.rating)
                );
                break;
            case "Release Date":
                // ProductsList has no real date field, so the item's position
                // in the array is used as a stand-in: later entries are
                // treated as the newest, so they're shown first.
                withIndex.sort((a, b) => b.index - a.index);
                break;
            case "Featured":
            default:
                // keep original array order
                break;
        }

        return withIndex.map((entry) => entry.product);
    }, [sortByValue]);

    // The actual number used for slicing — "All" means show every product on one page
    const productsPerPage = perPage === "All" ? ProductsList.length : perPage;

    const totalPages = Math.ceil(ProductsList.length / productsPerPage);

    const startIndex = (currentPage - 1) * productsPerPage;

    const currentProducts = sortedProducts.slice(
        startIndex,
        startIndex + productsPerPage
    );

    const ProductsTopRef = useRef<HTMLDivElement>(null);

    // "Show: N" dropdown open/close state, same on/off concept as isSortByOpen
    const isShowByOpen = useAppSelector((state) => state.shopUi.isShowByOpen);
    const showByRef = useRef<HTMLDivElement>(null);

    // "Sort by: ..." dropdown open/close state
    const isSortByOpen = useAppSelector((state) => state.shopUi.isSortByOpen);
    const sortByRef = useRef<HTMLDivElement>(null);

    // Close the dropdown on outside click, same behaviour as the original
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                showByRef.current &&
                !showByRef.current.contains(event.target as Node)
            ) {
                dispatch(closeShowBy());
            }
            if (
                sortByRef.current &&
                !sortByRef.current.contains(event.target as Node)
            ) {
                dispatch(closeSortBy());
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [dispatch]);

    const handlePageChange = (page: number) => {
        dispatch(setPage({ key: "productShow", page }));

        setTimeout(() => {
            if (ProductsTopRef.current) {
                const y =
                    ProductsTopRef.current.getBoundingClientRect().top +
                    window.pageYOffset -
                    100; // <-- offset

                window.scrollTo({
                    top: y,
                    behavior: "smooth",
                });
            }
        }, 0);
    };

    const handlePerPageChange = (value: 20 | 40 | 60 | 80 | "All") => {
        dispatch(setProductsPerPage(value));
        // jump back to page 1 whenever the page size changes, otherwise the
        // current page could end up out of range for the new total
        dispatch(setPage({ key: "productShow", page: 1 }));
        dispatch(closeShowBy());
    };

    const handleSortByChange = (
        value: "Featured" | "Price: Low to High" | "Price: High to Low" | "Release Date" | "Avg. Rating"
    ) => {
        dispatch(setSortByValue(value)); // this also closes the dropdown (see slice)
        // start back at page 1 so the newly-sorted list isn't viewed mid-way through
        dispatch(setPage({ key: "productShow", page: 1 }));
    };

    return (
        <>
            <SectionComment start="Start Quick view" end="End Quick view">
                <QuickView />
            </SectionComment>

            <SectionComment start="Start Breadcrumb" end="End Breadcrumb">
                <ShopBreadcrumb />
            </SectionComment>

            <SectionComment start="Start Show Products" end="End Show Products">
                <div className="container">
                    <div className="row" ref={ProductsTopRef}>
                        <div className="col-lg-4-5">
                            <div className="shop-product-fillter">
                                <div className="totall-product">
                                    <p>We found <strong className="text-brand">{ProductsList.length}</strong> items for you!</p>
                                </div>
                                <div className="sort-by-product-area">
                                    <div className={`sort-by-cover mr-10${isShowByOpen ? " show" : ""}`} ref={showByRef}>
                                        <div className="sort-by-product-wrap" onClick={() => dispatch(toggleShowBy())}>
                                            <div className="sort-by">
                                                <span><i className="fi-rs-apps"></i>Show:</span>
                                            </div>
                                            <div className="sort-by-dropdown-wrap">
                                                <span> {perPage} <i className="fi-rs-angle-small-down"></i></span>
                                            </div>
                                        </div>
                                        <div className={`sort-by-dropdown${isShowByOpen ? " show" : ""}`}>
                                            <ul>
                                                {[20, 40, 60, 80, "All"].map((option) => (
                                                    <li key={option}>
                                                        <a
                                                            className={perPage === option ? "active" : ""}
                                                            href="#"
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                handlePerPageChange(option as 20 | 40 | 60 | 80 | "All");
                                                            }}
                                                        >
                                                            {option}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                    <div className={`sort-by-cover${isSortByOpen ? " show" : ""}`} ref={sortByRef}>
                                        <div className="sort-by-product-wrap" onClick={() => dispatch(toggleSortBy())}>
                                            <div className="sort-by">
                                                <span><i className="fi-rs-apps-sort"></i>Sort by:</span>
                                            </div>
                                            <div className="sort-by-dropdown-wrap">
                                                <span> {sortByValue} <i className="fi-rs-angle-small-down"></i></span>
                                            </div>
                                        </div>
                                        <div className={`sort-by-dropdown${isSortByOpen ? " show" : ""}`}>
                                            <ul>
                                                {(
                                                    [
                                                        "Featured",
                                                        "Price: Low to High",
                                                        "Price: High to Low",
                                                        "Release Date",
                                                        "Avg. Rating",
                                                    ] as const
                                                ).map((option) => (
                                                    <li key={option}>
                                                        <a
                                                            className={sortByValue === option ? "active" : ""}
                                                            href="#"
                                                            onClick={(e) => {
                                                                e.preventDefault();
                                                                handleSortByChange(option);
                                                            }}
                                                        >
                                                            {option}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row product-grid">
                                {currentProducts.map((item, index) => (
                                    <div key={startIndex + index} className="col-lg-1-5 col-md-4 col-12 col-sm-6">
                                        <div className="product-cart-wrap mb-30">
                                            <div className="product-img-action-wrap">
                                                <div className="product-img product-img-zoom">
                                                    <Link to="shop-product-right.html">
                                                        <img className="default-img" src={item.default_img} alt="" />
                                                        <img className="hover-img" src={item.hover_img} alt="" />
                                                    </Link>
                                                </div>
                                                <div className="product-action-1">
                                                    <a aria-label="Add To Wishlist" className="action-btn" href="shop-wishlist.html"><i className="fi-rs-heart"></i></a>
                                                    <a aria-label="Compare" className="action-btn" href="shop-compare.html"><i className="fi-rs-shuffle"></i></a>
                                                    <a aria-label="Quick view" className="action-btn" data-bs-toggle="modal" data-bs-target="#quickViewModal"><i className="fi-rs-eye"></i></a>
                                                </div>
                                                {item.badges && item.badges.trim() !== "" && (
                                                    <div className="product-badges product-badges-position product-badges-mrg">
                                                        <span className={item.badges_color}>{item.badges}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="product-content-wrap">
                                                <div className="product-category">
                                                    <a href="shop-grid-right.html">{item.category}</a>
                                                </div>
                                                <h2><a href="shop-product-right.html">{item.title}</a></h2>
                                                <div className="product-rate-cover">
                                                    <div className="product-rate d-inline-block">
                                                        <div className="product-rating" style={{ width: '90%' }}></div>
                                                    </div>
                                                    <span className="font-small ml-5 text-muted"> ({item.rating})</span>
                                                </div>
                                                <div>
                                                    <span className="font-small text-muted">By <a href="vendor-details-1.html">{item.vendor}</a></span>
                                                </div>
                                                <div className="product-card-bottom">
                                                    <div className="product-price">
                                                        <span>${item.sale_price}</span>
                                                        <span className="old-price">${item.regular_price}</span>
                                                    </div>
                                                    <div className="add-cart">
                                                        <a className="add" href="shop-cart.html"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="pagination-area mt-20 mb-20">
                                <nav aria-label="Page navigation example">
                                    <ul className="pagination justify-content-start">
                                        <li className="page-item">
                                            <button className="page-link" disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)} style={{ cursor: currentPage === 1 ? "not-allowed" : "pointer" }}>
                                                <i className="fi-rs-arrow-small-left"></i>
                                            </button>
                                        </li>
                                        {[...Array(totalPages)].map((_, index) => (
                                            <li key={index} className={`page-item ${currentPage === index + 1 ? "active" : ""}`}>
                                                <button className="page-link" onClick={() => handlePageChange(index + 1)}>{index + 1}</button>
                                            </li>
                                        ))}
                                        <li className="page-item">
                                            <button className="page-link" disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)} style={{ cursor: currentPage === totalPages ? "not-allowed" : "pointer" }}>
                                                <i className="fi-rs-arrow-small-right"></i>
                                            </button>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                        <div className="col-lg-1-5 primary-sidebar sticky-sidebar">
                            <ShopPrimarySidebar />
                        </div>
                    </div>
                </div>
            </SectionComment>

            <SectionComment start="Start Deals" end="End Deals">
                <section className="section-padding pb-30 pt-50">
                    <div className="container">
                        <div className="section-title wow animate__animated animate__fadeIn">
                            <h3 className="">Deals Of The Day</h3>
                            <a className="show-all" href="shop-grid-right.html">
                                All Deals
                                <i className="fi-rs-angle-right"></i>
                            </a>
                        </div>
                        <div className="row">
                            <div className="col-xl-3 col-lg-4 col-md-6">
                                <div className="product-cart-wrap style-2 wow animate__animated animate__fadeInUp">
                                    <div className="product-img-action-wrap">
                                        <div className="product-img">
                                            <a href="shop-product-right.html">
                                                <img src="assets/imgs/banner/banner-5.png" alt="" />
                                            </a>
                                        </div>
                                    </div>
                                    <div className="product-content-wrap">
                                        <div className="deals-countdown-wrap">
                                            <Countdown targetDate="2026-08-30T23:59:59" />
                                        </div>
                                        <div className="deals-content">
                                            <h2><a href="shop-product-right.html">Seeds of Change Organic Quinoa, Brown, &amp; Red Rice</a></h2>
                                            <div className="product-rate-cover">
                                                <div className="product-rate d-inline-block">
                                                    <div className="product-rating" style={{ width: '90%' }}></div>
                                                </div>
                                                <span className="font-small ml-5 text-muted"> (4.0)</span>
                                            </div>
                                            <div>
                                                <span className="font-small text-muted">By <a href="vendor-details-1.html">NestFood</a></span>
                                            </div>
                                            <div className="product-card-bottom">
                                                <div className="product-price">
                                                    <span>$32.85</span>
                                                    <span className="old-price">$33.8</span>
                                                </div>
                                                <div className="add-cart">
                                                    <a className="add" href="shop-cart.html"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6">
                                <div className="product-cart-wrap style-2 wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.1s' }}>
                                    <div className="product-img-action-wrap">
                                        <div className="product-img">
                                            <a href="shop-product-right.html">
                                                <img src="assets/imgs/banner/banner-6.png" alt="" />
                                            </a>
                                        </div>
                                    </div>
                                    <div className="product-content-wrap">
                                        <div className="deals-countdown-wrap">
                                            <Countdown targetDate="2026-08-10T20:59:59" />
                                        </div>
                                        <div className="deals-content">
                                            <h2><a href="shop-product-right.html">Perdue Simply Smart Organics Gluten Free</a></h2>
                                            <div className="product-rate-cover">
                                                <div className="product-rate d-inline-block">
                                                    <div className="product-rating" style={{ width: '90%' }}></div>
                                                </div>
                                                <span className="font-small ml-5 text-muted"> (4.0)</span>
                                            </div>
                                            <div>
                                                <span className="font-small text-muted">By <a href="vendor-details-1.html">Old El Paso</a></span>
                                            </div>
                                            <div className="product-card-bottom">
                                                <div className="product-price">
                                                    <span>$24.85</span>
                                                    <span className="old-price">$26.8</span>
                                                </div>
                                                <div className="add-cart">
                                                    <a className="add" href="shop-cart.html"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 d-none d-lg-block">
                                <div className="product-cart-wrap style-2 wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.2s' }}>
                                    <div className="product-img-action-wrap">
                                        <div className="product-img">
                                            <a href="shop-product-right.html">
                                                <img src="assets/imgs/banner/banner-7.png" alt="" />
                                            </a>
                                        </div>
                                    </div>
                                    <div className="product-content-wrap">
                                        <div className="deals-countdown-wrap">
                                            <Countdown targetDate="2026-07-15T20:59:59" />
                                        </div>
                                        <div className="deals-content">
                                            <h2><a href="shop-product-right.html">Signature Wood-Fired Mushroom and Caramelized</a></h2>
                                            <div className="product-rate-cover">
                                                <div className="product-rate d-inline-block">
                                                    <div className="product-rating" style={{ width: '80%' }}></div>
                                                </div>
                                                <span className="font-small ml-5 text-muted"> (3.0)</span>
                                            </div>
                                            <div>
                                                <span className="font-small text-muted">By <a href="vendor-details-1.html">Progresso</a></span>
                                            </div>
                                            <div className="product-card-bottom">
                                                <div className="product-price">
                                                    <span>$12.85</span>
                                                    <span className="old-price">$13.8</span>
                                                </div>
                                                <div className="add-cart">
                                                    <a className="add" href="shop-cart.html"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 d-none d-xl-block">
                                <div className="product-cart-wrap style-2 wow animate__animated animate__fadeInUp" style={{ animationDelay: '0.3s', }}>
                                    <div className="product-img-action-wrap">
                                        <div className="product-img">
                                            <a href="shop-product-right.html">
                                                <img src="assets/imgs/banner/banner-8.png" alt="" />
                                            </a>
                                        </div>
                                    </div>
                                    <div className="product-content-wrap">
                                        <div className="deals-countdown-wrap">
                                            <Countdown targetDate="2027-01-30T00:59:59" />
                                        </div>
                                        <div className="deals-content">
                                            <h2><a href="shop-product-right.html">Simply Lemonade with Raspberry Juice</a></h2>
                                            <div className="product-rate-cover">
                                                <div className="product-rate d-inline-block">
                                                    <div className="product-rating" style={{ width: '80%' }}></div>
                                                </div>
                                                <span className="font-small ml-5 text-muted"> (3.0)</span>
                                            </div>
                                            <div>
                                                <span className="font-small text-muted">By <a href="vendor-details-1.html">Yoplait</a></span>
                                            </div>
                                            <div className="product-card-bottom">
                                                <div className="product-price">
                                                    <span>$15.85</span>
                                                    <span className="old-price">$16.8</span>
                                                </div>
                                                <div className="add-cart">
                                                    <a className="add" href="shop-cart.html"><i className="fi-rs-shopping-cart mr-5"></i>Add </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </SectionComment>
        </>
    )
}

export default ProductShow
