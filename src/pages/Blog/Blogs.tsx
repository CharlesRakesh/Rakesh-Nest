import { useEffect, useMemo, useRef } from "react";
import { Link } from 'react-router-dom';
import SectionComment from "../../components/SectionComment/SectionComment";
import BlogBreadcrumb from "../../components/Blog/BlogBreadcrumb";
import BlogPrimarySidebar from "../../components/Blog/BlogPrimarySidebar";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setPage } from "../../store/slices/paginationSlice";
import { toggleShowBy, closeShowBy, toggleSortBy, closeSortBy, setBlogsPerPage, setSortByValue } from "../../store/slices/blogsUiSlice";


const BlogsList = [
    {
        title: "The Intermediate Guide to Healthy Food",
        category: "Side Dish",
        blog_img: "assets/imgs/blog/blog-1.png",
    },
    {
        title: "Summer Quinoa Salad Jars with Lemon Dill",
        category: "Soups and Stews",
        blog_img: "assets/imgs/blog/blog-2.png",
    },
    {
        title: "Caprese Chicken with Smashed Potatoes",
        category: "Salad",
        blog_img: "assets/imgs/blog/blog-3.png",
    },
    {
        title: "Harissa Chickpeas with Whipped Feta",
        category: "Dessert",
        blog_img: "assets/imgs/blog/blog-4.png",
    },
    {
        title: "Almond Butter Chocolate Chip Zucchini Bars",
        category: "Breakfast",
        blog_img: "assets/imgs/blog/blog-5.png",
    },
    {
        title: "Smoky Beans & Greens Tacos with Aji Verde",
        category: "Vegan",
        blog_img: "assets/imgs/blog/blog-6.png",
    },
    {
        title: "Sticky Ginger Rice Bowls with Pickled Veg",
        category: "Gluten Free",
        blog_img: "assets/imgs/blog/blog-7.png",
    },
    {
        title: "Creamy Garlic Sun-Dried Tomato Pasta",
        category: "Side Dish",
        blog_img: "assets/imgs/blog/blog-8.png",
    },
    {
        title: "The Absolute Easiest Spinach and Pizza",
        category: "Dairy Free",
        blog_img: "assets/imgs/blog/blog-9.png",
    },
    {
        title: "Sticky Ginger Rice Bowls with Pickled",
        category: "Salad",
        blog_img: "assets/imgs/blog/blog-10.png",
    },
    {
        title: "The Best Soft Chocolate Chip Cookies",
        category: "Soups",
        blog_img: "assets/imgs/blog/blog-1.png",
    },
    {
        title: "Baked Mozzarella Chicken Rolls",
        category: "Vegetarian",
        blog_img: "assets/imgs/blog/blog-12.png",
    },
    {
        title: "The Best Avocado Egg Salad",
        category: "Dessert",
        blog_img: "assets/imgs/blog/blog-13.png",
    },
    {
        title: "The litigants on the screen are not actors",
        category: "Vegetarian",
        blog_img: "assets/imgs/blog/blog-14.png",
    },
    {
        title: "The litigants on the screen are not actors",
        category: "Vegetarian",
        blog_img: "assets/imgs/blog/blog-15.png",
    },
    {
        title: "The Intermediate Guide to Healthy Food",
        category: "Side Dish",
        blog_img: "assets/imgs/blog/blog-1.png",
    },
    {
        title: "Summer Quinoa Salad Jars with Lemon Dill",
        category: "Soups and Stews",
        blog_img: "assets/imgs/blog/blog-2.png",
    },
    {
        title: "Caprese Chicken with Smashed Potatoes",
        category: "Salad",
        blog_img: "assets/imgs/blog/blog-3.png",
    },
    {
        title: "Harissa Chickpeas with Whipped Feta",
        category: "Dessert",
        blog_img: "assets/imgs/blog/blog-4.png",
    },
    {
        title: "Almond Butter Chocolate Chip Zucchini Bars",
        category: "Breakfast",
        blog_img: "assets/imgs/blog/blog-5.png",
    },
    {
        title: "Smoky Beans & Greens Tacos with Aji Verde",
        category: "Vegan",
        blog_img: "assets/imgs/blog/blog-6.png",
    },
    {
        title: "Sticky Ginger Rice Bowls with Pickled Veg",
        category: "Gluten Free",
        blog_img: "assets/imgs/blog/blog-7.png",
    },
    {
        title: "Creamy Garlic Sun-Dried Tomato Pasta",
        category: "Side Dish",
        blog_img: "assets/imgs/blog/blog-8.png",
    },
    {
        title: "The Absolute Easiest Spinach and Pizza",
        category: "Dairy Free",
        blog_img: "assets/imgs/blog/blog-9.png",
    },
    {
        title: "Sticky Ginger Rice Bowls with Pickled",
        category: "Salad",
        blog_img: "assets/imgs/blog/blog-10.png",
    },
    {
        title: "The Best Soft Chocolate Chip Cookies",
        category: "Soups",
        blog_img: "assets/imgs/blog/blog-1.png",
    },
    {
        title: "Baked Mozzarella Chicken Rolls",
        category: "Vegetarian",
        blog_img: "assets/imgs/blog/blog-12.png",
    },
    {
        title: "The Best Avocado Egg Salad",
        category: "Dessert",
        blog_img: "assets/imgs/blog/blog-13.png",
    },
    {
        title: "The litigants on the screen are not actors",
        category: "Vegetarian",
        blog_img: "assets/imgs/blog/blog-14.png",
    },
    {
        title: "The litigants on the screen are not actors",
        category: "Vegetarian",
        blog_img: "assets/imgs/blog/blog-15.png",
    },
];


const Blog = () => {

    const currentPage = useAppSelector((state) => state.pagination.blogs);
    const dispatch = useAppDispatch();

    // "Show: N" value: 15 / 30 / 45 / 60 / "All"
    const perPage = useAppSelector((state) => state.blogsUi.blogsPerPage);

    // Currently selected "Sort" option
    const sortByValue = useAppSelector((state) => state.blogsUi.sortByValue);

    // Sort a COPY of the list so BlogsList's own order (used by "Featured")
    // is never mutated.
    //
    // NOTE: BlogsList only has title/category/blog_img — there's no real
    // date or comment-count field yet, so "Newest", "Most comments" and
    // "Release Date" all fall back to using each item's position in the
    // array as a stand-in (later entries treated as newest / most active).
    // Swap these for real fields once the data has them.
    const sortedBlogs = useMemo(() => {
        const withIndex = BlogsList.map((blog, index) => ({ blog, index }));

        switch (sortByValue) {
            case "Newest":
            case "Release Date":
            case "Most comments":
                withIndex.sort((a, b) => b.index - a.index);
                break;
            case "Featured":
            default:
                break;
        }

        return withIndex.map((entry) => entry.blog);
    }, [sortByValue]);

    // The actual number used for slicing — "All" means show everything on one page
    const blogsPerPage = perPage === "All" ? BlogsList.length : perPage;

    const totalPages = Math.ceil(BlogsList.length / blogsPerPage);

    const startIndex = (currentPage - 1) * blogsPerPage;

    const currentBlogs = sortedBlogs.slice(
        startIndex,
        startIndex + blogsPerPage
    );

    const blogsTopRef = useRef<HTMLDivElement>(null);

    // "Show: N" dropdown open/close state
    const isShowByOpen = useAppSelector((state) => state.blogsUi.isShowByOpen);
    const showByRef = useRef<HTMLDivElement>(null);

    // "Sort: ..." dropdown open/close state
    const isSortByOpen = useAppSelector((state) => state.blogsUi.isSortByOpen);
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
        dispatch(setPage({ key: "blogs", page }));

        setTimeout(() => {
            if (blogsTopRef.current) {
                const y =
                    blogsTopRef.current.getBoundingClientRect().top +
                    window.pageYOffset -
                    100; // <-- offset

                window.scrollTo({
                    top: y,
                    behavior: "smooth",
                });
            }
        }, 0);
    };

    const handlePerPageChange = (value: 15 | 30 | 45 | 60 | "All") => {
        dispatch(setBlogsPerPage(value));
        // jump back to page 1 whenever the page size changes
        dispatch(setPage({ key: "blogs", page: 1 }));
        dispatch(closeShowBy());
    };

    const handleSortByChange = (
        value: "Featured" | "Newest" | "Most comments" | "Release Date"
    ) => {
        dispatch(setSortByValue(value)); // also closes the dropdown (see slice)
        dispatch(setPage({ key: "blogs", page: 1 }));
    };

    return (
        <>
            <SectionComment start="Start Breadcrumb" end="End Breadcrumb">
                <BlogBreadcrumb />
            </SectionComment>

            <SectionComment start="Start Blog Grid" end="End Blog Grid">
                <div className="page-content mb-50" ref={blogsTopRef}>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-9">
                                <div className="shop-product-fillter mb-50 pr-30">
                                    <div className="totall-product">
                                        <h2>
                                            <img className="w-36px mr-20" src="assets/imgs/theme/icons/category-1.svg" alt="" />
                                            Recips Articles
                                        </h2>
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
                                                    {([15, 30, 45, 60, "All"] as const).map((option) => (
                                                        <li key={option}>
                                                            <Link
                                                                className={perPage === option ? "active" : ""}
                                                                to="#"
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    handlePerPageChange(option);
                                                                }}
                                                            >
                                                                {option}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                        <div className={`sort-by-cover${isSortByOpen ? " show" : ""}`} ref={sortByRef}>
                                            <div className="sort-by-product-wrap" onClick={() => dispatch(toggleSortBy())}>
                                                <div className="sort-by">
                                                    <span><i className="fi-rs-apps-sort"></i>Sort:</span>
                                                </div>
                                                <div className="sort-by-dropdown-wrap">
                                                    <span>{sortByValue} <i className="fi-rs-angle-small-down"></i></span>
                                                </div>
                                            </div>
                                            <div className={`sort-by-dropdown${isSortByOpen ? " show" : ""}`}>
                                                <ul>
                                                    {(
                                                        [
                                                            "Featured",
                                                            "Newest",
                                                            "Most comments",
                                                            "Release Date",
                                                        ] as const
                                                    ).map((option) => (
                                                        <li key={option}>
                                                            <Link
                                                                className={sortByValue === option ? "active" : ""}
                                                                to="#"
                                                                onClick={(e) => {
                                                                    e.preventDefault();
                                                                    handleSortByChange(option);
                                                                }}
                                                            >
                                                                {option}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="loop-grid pr-30">
                                    <div className="row">
                                        {currentBlogs.map((item, index) => (
                                            <article key={startIndex + index} className="col-xl-4 col-lg-6 col-md-6 text-center hover-up mb-30 animated">
                                                <div className="post-thumb">
                                                    <Link to="blog-post-right.html">
                                                        <img className="border-radius-15" src={item.blog_img} alt="" />
                                                    </Link>
                                                    {/* <div className="entry-meta">
                                                    <Link className="entry-meta meta-2" to="blog-category-grid.html"><i className="fi-rs-heart"></i></Link>
                                                </div> */}
                                                </div>
                                                <div className="entry-content-2">
                                                    <h6 className="mb-10 font-sm"><Link className="entry-meta text-muted" to="blog-category-grid.html">{item.category}</Link></h6>
                                                    <h4 className="post-title mb-15">
                                                        <Link to="blog-post-right.html">{item.title}</Link>
                                                    </h4>
                                                    <div className="entry-meta font-xs color-grey mt-10 pb-10">
                                                        <div>
                                                            <span className="post-on mr-10">25 April 2024</span>
                                                            <span className="hit-count has-dot mr-10">126k Views</span>
                                                            <span className="hit-count has-dot">4 mins read</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                </div>
                                <div className="pagination-area mt-15 mb-sm-5 mb-lg-0">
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
                            <div className="col-lg-3 primary-sidebar">
                                <BlogPrimarySidebar />
                            </div>
                        </div>
                    </div>
                </div>
            </SectionComment>
        </>
    )
}

export default Blog
