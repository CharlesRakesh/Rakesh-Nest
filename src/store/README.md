# Redux Toolkit state management

This app's inline `useState` calls have been centralized into a Redux Toolkit
store under `src/store/`. This covers **existing** UI state only — Cart,
Wishlist, Compare, and Auth are still static markup in this template and were
intentionally left alone (per project scope).

## Store shape (`src/store/index.ts`)

| Slice             | File                          | Backs                                                              |
|--------------------|-------------------------------|---------------------------------------------------------------------|
| `navigation`       | `slices/navigationSlice.ts`   | Mobile menu, sidebar search, category dropdown, "more categories", mobile accordion, header Category/Location dropdowns (open flag + selected value) |
| `shopUi`           | `slices/shopUiSlice.ts`       | Shop grid "Sort by" dropdown, shop filter panel                    |
| `checkout`         | `slices/checkoutSlice.ts`     | Checkout accordion toggles, selected payment method                |
| `productDetails`   | `slices/productDetailsSlice.ts` | Quantity stepper on the Product Details page                    |
| `quickView`        | `slices/quickViewSlice.ts`    | Quantity stepper inside the Quick View modal                       |
| `pagination`       | `slices/paginationSlice.ts`   | Current page for Vendors, Vendor products tab, Blogs, Shop grid (one key per page) |
| `contactForm`      | `slices/contactFormSlice.ts`  | Contact page form fields                                           |
| `account`          | `slices/accountSlice.ts`      | My Account active tab                                              |

`src/store/hooks.ts` exports typed `useAppDispatch` / `useAppSelector` — use
these instead of the plain `react-redux` hooks everywhere in the app.

The 9 existing custom hooks in `src/hooks/` (`useCategoryToggle`,
`useMoreCategories`, `useMobileMenu`, `useSidebarSearch`, `useSortBy`,
`useShopFilter`, `useCheckoutToggles`, `usePaymentMethod`,
`useMobileMenuAccordion`) now read/write these slices internally. Their
external API is unchanged, so components that already used them didn't need
to change.

## What was intentionally left as local `useState`/`useRef`

Not everything belongs in Redux. These were kept local, with a comment at
each site explaining why:

- **`nav1` / `nav2` in `ProductDetails.tsx` and `QuickView.tsx`** — these hold
  live `react-slick` `Slider` component instances for the `asNavFor` prop.
  They aren't plain data (not serializable), so putting them in the Redux
  store would trip Redux's serializability checks and provides no benefit.
- **`PriceRangeFilter` min/max values** — this component is mounted as three
  *simultaneous, independent* instances (Shop, Product, Vendor sidebars).
  Global state would make all three sliders share one value instead of each
  filtering its own list.
- **`ImageZoom` zoom state, `Countdown` timer, `Offer` banner, `HeaderTop`
  rotating ticker index** — all high-frequency (mousemove/interval-driven) or
  single-purpose ephemeral state. Dispatching Redux actions on every
  mousemove/tick would be wasteful and is an anti-pattern per the Redux
  Toolkit style guide ("not all state needs to live in the store").
- **`CategoryDropdown` / `LocationDropdown` search text & keyboard
  highlight index** — per-keystroke typeahead state. Only the *open* flag and
  *selected* value moved to Redux (`navigation` slice); the rest stayed local.

## Adding new global state

1. Add a slice under `src/store/slices/`.
2. Register its reducer in `src/store/index.ts`.
3. Read/write it with `useAppSelector` / `useAppDispatch` from
   `src/store/hooks.ts`.

If you build out real Cart/Wishlist/Compare/Auth state later, follow the same
pattern — one slice per domain.
