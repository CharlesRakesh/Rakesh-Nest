# React Hooks — main.js Conversion Guide

Every block of jQuery from `main.js` is replaced by one of these hooks.
Drop the hook into the component that owns the relevant DOM, and remove the jQuery dependency entirely.

---

## 1. `useStickyHeader` → Menu Stick
**Original:** `win.on("scroll", ...)` adds/removes `.stick` on `.sticky-bar`

```tsx
// HeaderBottom.tsx
import { useStickyHeader } from "../hooks";

const HeaderBottom = () => {
    useStickyHeader(); // that's it — one line
    return <div className="header-bottom sticky-bar">...</div>;
};
```

---

## 2. `ScrollUpButton` → $.scrollUp()
**Original:** jQuery plugin rendering a fixed scroll-to-top button

```tsx
// MainLayout.tsx  — add once, works everywhere
import { ScrollUpButton } from "../hooks";

const MainLayout = () => (
    <>
        <Outlet />
        <ScrollUpButton />   {/* renders fixed button after 300px scroll */}
    </>
);
```

---

## 3. `usePreloader` → Page Loading
**Original:** `$(window).on("load", ...)` fades out `#preloader-active`

```tsx
// App.tsx or MainLayout.tsx
import { usePreloader } from "../hooks";

const App = () => {
    const isLoading = usePreloader(450);
    return (
        <>
            {isLoading && (
                <div id="preloader-active">
                    {/* your spinner/logo */}
                </div>
            )}
            <Router>...</Router>
        </>
    );
};
```

---

## 4. `useMobileMenu` → mobileHeaderActive()
**Original:** `.burger-icon` click adds `sidebar-visible` / `mobile-menu-active`

```tsx
// Header.tsx — lift state up so burger + drawer share it
import { useMobileMenu } from "../hooks";

const Header = () => {
    const { isMobileMenuOpen, openMobileMenu, closeMobileMenu } = useMobileMenu();
    return (
        <>
            {/* Pass openMobileMenu to HeaderBottom's burger button */}
            <HeaderBottom onBurgerClick={openMobileMenu} />

            {/* Pass isMobileMenuOpen + closeMobileMenu to HeaderMobile */}
            <HeaderMobile isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />

            {/* Overlay */}
            {isMobileMenuOpen && (
                <div className="body-overlay-1" onClick={closeMobileMenu} />
            )}
        </>
    );
};
```

```tsx
// HeaderMobile.tsx — apply class from prop
const HeaderMobile = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => (
    <div className={`mobile-header-active mobile-header-wrapper-style${isOpen ? " sidebar-visible" : ""}`}>
        <button className="mobile-menu-close" onClick={onClose}>×</button>
        ...
    </div>
);
```

---

## 5. `useMobileMenuAccordion` → Off-canvas sub-menu toggle
**Original:** jQuery slideUp/slideDown on `.mobile-menu .dropdown`

```tsx
// HeaderMobile.tsx
import { useMobileMenuAccordion } from "../hooks";

const HeaderMobile = () => {
    const { openItem, toggleItem } = useMobileMenuAccordion();
    return (
        <ul className="mobile-menu">
            <li className={openItem === "shop" ? "active" : ""}>
                <span className="menu-expand" onClick={() => toggleItem("shop")}>
                    <i className="fi-rs-angle-small-down" />
                </span>
                <a href="#">Shop</a>
                {openItem === "shop" && (
                    <ul className="dropdown">
                        <li><a href="/shop">All Products</a></li>
                    </ul>
                )}
            </li>
        </ul>
    );
};
```

---

## 6. `useCategoryToggle` → Category toggle function
**Original:** `.categories-button-active` click adds/removes `.open`

```tsx
// HeaderBottom.tsx
import { useCategoryToggle } from "../hooks";

const HeaderBottom = () => {
    const { isOpen, toggleCategory, categoryRef } = useCategoryToggle();
    return (
        <div ref={categoryRef} className="main-categori-wrap">
            <a className={`categories-button-active${isOpen ? " open" : ""}`}
               onClick={toggleCategory}>
                Browse All Categories
            </a>
            <div className={`categories-dropdown-active-large${isOpen ? " open" : ""}`}>
                ...
            </div>
        </div>
    );
};
```

---

## 7. `useMoreCategories` → Show more categories
**Original:** `.more_categories` click slideToggle on `.more_slide_open`

```tsx
// HeaderBottom.tsx (inside category dropdown)
import { useMoreCategories } from "../hooks";

const HeaderBottom = () => {
    const { isMoreOpen, toggleMore } = useMoreCategories();
    return (
        <div className="categories-dropdown-wrap">
            {/* always-visible items */}
            <div className={`more_categories${isMoreOpen ? " show" : ""}`} onClick={toggleMore}>
                <span className="heading-sm-1">{isMoreOpen ? "Show less..." : "Show more..."}</span>
            </div>
            {isMoreOpen && (
                <div className="more_slide_open">
                    {/* extra category items */}
                </div>
            )}
        </div>
    );
};
```

---

## 8. `useSidebarSearch` → sidebarSearch()
**Original:** `.search-active` click adds `.search-visible` to `.main-search-active`

```tsx
// Header.tsx or wherever your search trigger lives
import { useSidebarSearch } from "../hooks";

const Header = () => {
    const { isSearchOpen, openSearch, closeSearch } = useSidebarSearch();
    return (
        <>
            <a className="search-active" onClick={openSearch}>
                <img src="..." alt="search" />
            </a>
            <div className={`main-search-active${isSearchOpen ? " search-visible" : ""}`}>
                <button className="search-close" onClick={closeSearch}>×</button>
                <input type="text" placeholder="Search..." />
            </div>
        </>
    );
};
```

---

## 9. `useSortBy` → Sort by active
**Original:** `.sort-by-product-wrap` click toggles `.show` on dropdown + parent

```tsx
// Shop.tsx or SortByDropdown.tsx
import { useSortBy } from "../hooks";

const SortBy = () => {
    const { isOpen, toggleSortBy, sortRef } = useSortBy();
    return (
        <div ref={sortRef} className={`sort-by-product-area${isOpen ? " show" : ""}`}>
            <div className="sort-by-product-wrap" onClick={toggleSortBy}>
                Sort by
            </div>
            <div className={`sort-by-dropdown${isOpen ? " show" : ""}`}>
                <ul>
                    <li>Default sorting</li>
                    <li>Sort by popularity</li>
                    <li>Sort by price: low to high</li>
                </ul>
            </div>
        </div>
    );
};
```

---

## 10. `useShopFilter` → Shop filter active
**Original:** `.shop-filter-toogle` click slideToggle on `.shop-product-fillter-header`

```tsx
// Shop.tsx
import { useShopFilter } from "../hooks";

const Shop = () => {
    const { isFilterOpen, isFilterIconActive, toggleFilter } = useShopFilter();
    return (
        <>
            <button
                className={`shop-filter-toogle${isFilterIconActive ? " active" : ""}`}
                onClick={toggleFilter}
            >
                Filter
            </button>
            {isFilterOpen && (
                <div className="shop-product-fillter-header">
                    {/* filter options */}
                </div>
            )}
        </>
    );
};
```

---

## 11. `useCheckoutToggles` → Checkout slideToggle blocks
**Original:** Three separate jQuery slideToggle click handlers on checkout page

```tsx
// Checkout.tsx
import { useCheckoutToggles } from "../hooks";

const Checkout = () => {
    const { showLoginInfo, showLoginInfo3, showToggle, showToggle2,
            toggleLoginInfo, toggleLoginInfo3, toggleSection, toggleSection2 } = useCheckoutToggles();
    return (
        <>
            <a className="checkout-click1" onClick={toggleLoginInfo}>Have a coupon?</a>
            {showLoginInfo && <div className="checkout-login-info">Coupon form here</div>}

            <a className="checkout-click3" onClick={toggleLoginInfo3}>Have a promo code?</a>
            {showLoginInfo3 && <div className="checkout-login-info3">Promo form here</div>}

            <a className="checkout-toggle" onClick={toggleSection}>Create account?</a>
            {showToggle && <div className="open-toggle">Account fields here</div>}
        </>
    );
};
```

---

## 12. `usePaymentMethod` → paymentMethodChanged()
**Original:** Radio input click adds `.payment-selected` to selected `.sin-payment`

```tsx
// Checkout.tsx
import { usePaymentMethod } from "../hooks";

const Checkout = () => {
    const { selectedPayment, selectPayment } = usePaymentMethod();
    return (
        <div className="payment-method">
            {["cod", "bank_transfer", "paypal"].map((method) => (
                <div key={method}
                     className={`sin-payment${selectedPayment === method ? " payment-selected" : ""}`}>
                    <input type="radio" name="payment_method" value={method}
                           onChange={() => selectPayment(method)} />
                    {method.replace("_", " ").toUpperCase()}
                </div>
            ))}
        </div>
    );
};
```

---

## 13. `useCountdown` → [data-countdown] timer
**Original:** jQuery countdown plugin rendering days/hours/mins/sec spans

```tsx
// Any component with a sale countdown
import { useCountdown } from "../hooks";

const CountdownTimer = ({ endDate }: { endDate: string }) => {
    const { days, hours, minutes, seconds } = useCountdown(endDate);
    return (
        <div className="deals-countdown">
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{days}</span>
                <span className="countdown-period"> days </span>
            </span>
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{hours}</span>
                <span className="countdown-period"> hours </span>
            </span>
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{minutes}</span>
                <span className="countdown-period"> mins </span>
            </span>
            <span className="countdown-section">
                <span className="countdown-amount hover-up">{seconds}</span>
                <span className="countdown-period"> sec </span>
            </span>
        </div>
    );
};

// Usage:
// <CountdownTimer endDate="2024-12-31T23:59:59" />
```

---

## Slick slider (carousels)
The jQuery Slick carousel calls are already handled by the `react-slick` package you installed.
Use `<Slider {...settings}>` from `react-slick` in each carousel component.
Slider configs map 1-to-1 with the original jQuery options.

## WOW.js animations
Install `wowjs` and initialise once in your root layout:
```tsx
// MainLayout.tsx
import { WOW } from "wowjs";
useEffect(() => { new WOW().init(); }, []);
```

## Magnific Popup (img-popup)
Replace with `react-image-lightbox` or `yet-another-react-lightbox` — both are drop-in React equivalents with no jQuery dependency.

## select2
Replace with `react-select` — fully React-native, same features.

## noUiSlider (price range)
Use `@mantine/core` Range Slider or `rc-slider` — both are React-native price range sliders.
