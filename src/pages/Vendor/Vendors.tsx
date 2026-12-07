import { useEffect, useMemo, useRef } from "react";
import { Link } from 'react-router-dom';
import SectionComment from "../../components/SectionComment/SectionComment";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setPage } from "../../store/slices/paginationSlice";
import { toggleShowBy, closeShowBy, toggleSortBy, closeSortBy, setVendorsPerPage, setSortByValue } from "../../store/slices/vendorsUiSlice";


const VendorsList = [
    {
        title: "Nature Food",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "Mall",
        badges_color: "hot",
    },
    {
        title: "Country Crock",
        since: "2019",
        products: "18",
        vendor_img: "assets/imgs/vendor/vendor-7.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "Preferred",
        badges_color: "best",
    },
    {
        title: "Hambger Hel",
        since: "2012",
        products: "63",
        vendor_img: "assets/imgs/vendor/vendor-2.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "Mall",
        badges_color: "hot",
    },
    {
        title: "Totino's Pizza",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-8.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "Mall",
        badges_color: "hot",
    },
    {
        title: "Maruchan Ramen",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-3.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "USA Noodle Soup",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-9.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Red Baron Pizza",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-4.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Mrs. Smith's Pie",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-10.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Dove Promises",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-5.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Mrs. Dash",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-11.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Lindt Grocery A1",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-6.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Snyder's-Lance",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-12.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Dreyer's/Edy's",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-13.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Wonderful",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-14.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Almonds",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-15.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Nature Food",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "Mall",
        badges_color: "hot",
    },
    {
        title: "Country Crock",
        since: "2019",
        products: "18",
        vendor_img: "assets/imgs/vendor/vendor-7.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "Preferred",
        badges_color: "best",
    },
    {
        title: "Hambger Hel",
        since: "2012",
        products: "63",
        vendor_img: "assets/imgs/vendor/vendor-2.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "Mall",
        badges_color: "hot",
    },
    {
        title: "Totino's Pizza",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-8.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "Mall",
        badges_color: "hot",
    },
    {
        title: "Maruchan Ramen",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-3.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "USA Noodle Soup",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-9.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Red Baron Pizza",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-4.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Mrs. Smith's Pie",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-10.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Dove Promises",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-5.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Mrs. Dash",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-11.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Lindt Grocery A1",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-6.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Snyder's-Lance",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-12.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Dreyer's/Edy's",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-13.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Wonderful",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-14.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
        badges_color: "",
    },
    {
        title: "Almonds",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-15.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
    {
        title: "Pistachios",
        since: "2012",
        products: "380",
        vendor_img: "assets/imgs/vendor/vendor-1.png",
        address: "5171 W Campbell Ave undefined Kent, Utah 53127 United States",
        phone: "(+91) - 540-025-124553",
        badges: "",
    },
];


const Vendors = () => {

    const currentPage = useAppSelector((state) => state.pagination.vendors);
    const dispatch = useAppDispatch();

    // "Show: N" value, e.g. 20 / 40 / 60 / 80 / "All"
    const perPage = useAppSelector((state) => state.vendorsUi.vendorsPerPage);

    // Currently selected "Sort by" option
    const sortByValue = useAppSelector((state) => state.vendorsUi.sortByValue);

    // Sort a COPY of the list so VendorsList's own order (used by "Featured")
    // is never mutated.
    const sortedVendors = useMemo(() => {
        const withIndex = VendorsList.map((vendor, index) => ({ vendor, index }));

        switch (sortByValue) {
            case "Mall":
                // vendors badged "Mall" bubble to the top
                withIndex.sort(
                    (a, b) =>
                        (b.vendor.badges === "Mall" ? 1 : 0) -
                        (a.vendor.badges === "Mall" ? 1 : 0)
                );
                break;
            case "Preferred":
                // vendors badged "Preferred" bubble to the top
                withIndex.sort(
                    (a, b) =>
                        (b.vendor.badges === "Preferred" ? 1 : 0) -
                        (a.vendor.badges === "Preferred" ? 1 : 0)
                );
                break;
            case "Total items":
                withIndex.sort(
                    (a, b) => parseInt(b.vendor.products, 10) - parseInt(a.vendor.products, 10)
                );
                break;
            case "Avg. Rating":
                // NOTE: VendorsList has no real rating field yet (the "(4.0)"
                // shown on every card is hardcoded), so there's nothing to
                // sort by. This falls back to original order until a real
                // rating field is added to the data.
                break;
            case "Featured":
            default:
                break;
        }

        return withIndex.map((entry) => entry.vendor);
    }, [sortByValue]);

    // The actual number used for slicing — "All" means show every vendor on one page
    const vendorsPerPage = perPage === "All" ? VendorsList.length : perPage;

    const totalPages = Math.ceil(VendorsList.length / vendorsPerPage);

    const startIndex = (currentPage - 1) * vendorsPerPage;

    const currentVendors = sortedVendors.slice(
        startIndex,
        startIndex + vendorsPerPage
    );

    const vendorsTopRef = useRef<HTMLDivElement>(null);

    // "Show: N" dropdown open/close state
    const isShowByOpen = useAppSelector((state) => state.vendorsUi.isShowByOpen);
    const showByRef = useRef<HTMLDivElement>(null);

    // "Sort by: ..." dropdown open/close state
    const isSortByOpen = useAppSelector((state) => state.vendorsUi.isSortByOpen);
    const sortByRef = useRef<HTMLDivElement>(null);

    // Close whichever dropdown is open on outside click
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
        dispatch(setPage({ key: "vendors", page }));

        setTimeout(() => {
            if (vendorsTopRef.current) {
                const y =
                    vendorsTopRef.current.getBoundingClientRect().top +
                    window.pageYOffset -
                    240; // <-- offset

                window.scrollTo({
                    top: y,
                    behavior: "smooth",
                });
            }
        }, 0);
    };

    const handlePerPageChange = (value: 20 | 40 | 60 | 80 | "All") => {
        dispatch(setVendorsPerPage(value));
        // jump back to page 1 whenever the page size changes
        dispatch(setPage({ key: "vendors", page: 1 }));
        dispatch(closeShowBy());
    };

    const handleSortByChange = (
        value: "Featured" | "Mall" | "Preferred" | "Total items" | "Avg. Rating"
    ) => {
        dispatch(setSortByValue(value)); // also closes the dropdown (see slice)
        dispatch(setPage({ key: "vendors", page: 1 }));
    };

    return (
        <>
            <SectionComment start="Start Breadcrumb" end="End Breadcrumb">
                <div className="page-header breadcrumb-wrap">
                    <div className="container">
                        <div className="breadcrumb">
                            <Link to="/" rel="nofollow"><i className="fi-rs-home mr-5"></i>Home</Link>
                            <span></span> Vendors List
                        </div>
                    </div>
                </div>
            </SectionComment>

            <SectionComment start="Start Vendors List" end="End Vendors List">
                <div className="page-content pt-50 pb-50">
                    <div className="container">
                        <div className="archive-header-2 text-center">
                            <h1 className="display-2 mb-50">Vendors List</h1>
                            <div className="row">
                                <div className="col-lg-5 mx-auto">
                                    <div className="sidebar-widget-2 widget_search mb-50">
                                        <div className="search-form">
                                            <form action="#">
                                                <input type="text" placeholder="Search vendors (by name or ID)..." />
                                                <button type="submit"><i className="fi-rs-search"></i></button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row filter-area mb-50">
                            <div className="col-12 col-lg-12 mx-auto">
                                <div className="shop-product-fillter">
                                    <div className="totall-product">
                                        <p>We have <strong className="text-brand">{VendorsList.length}</strong> vendors now</p>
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
                                                    {([20, 40, 60, 80, "All"] as const).map((option) => (
                                                        <li key={option}>
                                                            <a
                                                                className={perPage === option ? "active" : ""}
                                                                href="#"
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    handlePerPageChange(option);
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
                                                            "Mall",
                                                            "Preferred",
                                                            "Total items",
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
                            </div>
                        </div>
                        <div className="row vendor-grid" ref={vendorsTopRef}>
                            {currentVendors.map((item, index) => (
                                <div key={startIndex + index} className="col-lg-3 col-md-6 col-12 col-sm-6">
                                    <div className="vendor-wrap mb-40">
                                        <div className="vendor-img-action-wrap">
                                            <div className="vendor-img">
                                                <a href="vendor-details-1.html">
                                                    <img className="default-img" src={item.vendor_img} alt="" />
                                                </a>
                                            </div>
                                            {item.badges && item.badges.trim() !== "" && (
                                                <div className="product-badges product-badges-position product-badges-mrg">
                                                    <span className={item.badges_color}>{item.badges}</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="vendor-content-wrap">
                                            <div className="d-flex justify-content-between align-items-end mb-30">
                                                <div>
                                                    <div className="product-category">
                                                        <span className="text-muted">Since {item.since}</span>
                                                    </div>
                                                    <h4 className="mb-5"><a href="vendor-details-1.html">{item.title}</a></h4>
                                                    <div className="product-rate-cover">
                                                        <div className="product-rate d-inline-block">
                                                            <div className="product-rating" style={{ width: '90%' }}></div>
                                                        </div>
                                                        <span className="font-small ml-5 text-muted"> (4.0)</span>
                                                    </div>
                                                </div>
                                                <div className="mb-10">
                                                    <span className="font-small total-product">{item.products} products</span>
                                                </div>
                                            </div>
                                            <div className="vendor-info mb-30">
                                                <ul className="contact-infor text-muted">
                                                    <li><img src="assets/imgs/theme/icons/icon-location.svg" alt="" /><strong>Address: </strong> <span>{item.address}</span></li>
                                                    <li><img src="assets/imgs/theme/icons/icon-contact.svg" alt="" /><strong>Call Us:</strong><span>{item.phone}</span></li>
                                                </ul>
                                            </div>
                                            <a href="vendor-details-1.html" className="btn btn-xs">Visit Store <i className="fi-rs-arrow-small-right"></i></a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {/* <!--end vendor card--> */}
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
                </div>
            </SectionComment>
        </>
    )
}

export default Vendors
