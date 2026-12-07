import { useState, useRef, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setShippingDropdownOpen, selectShippingDropdownValue } from '../../store/slices/shippingSlice';

export const indianStates = [
    'Select State',
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
    'Andaman and Nicobar Islands',
    'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Jammu and Kashmir',
    'Ladakh',
    'Lakshadweep',
    'Puducherry',
];

interface ShippingLocationDropdownProps {
    onSelect?: (state: string) => void;
}

const ShippingLocationDropdown = ({ onSelect }: ShippingLocationDropdownProps) => {
    // isOpen/selected are shared, single-instance UI state -> Redux `shipping` slice.
    // search/highlightIndex are per-keystroke ephemeral typeahead state -> stay local.
    const isOpen = useAppSelector((state) => state.shipping.shippingDropdownOpen);
    const selected = useAppSelector((state) => state.shipping.shippingDropdownSelected);
    const dispatch = useAppDispatch();

    const [search, setSearch] = useState('');
    const [highlightIndex, setHighlightIndex] = useState(0);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                dispatch(setShippingDropdownOpen(false));
                setSearch('');
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [dispatch]);

    // Focus search input when opened
    useEffect(() => {
        if (isOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isOpen]);

    const filteredStates = indianStates.filter((state) =>
        state.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = (state: string) => {
        dispatch(selectShippingDropdownValue(state));
        setSearch('');
        onSelect?.(state);
    };

    const handleToggle = () => {
        dispatch(setShippingDropdownOpen(!isOpen));
        setHighlightIndex(0);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightIndex((prev) => Math.min(prev + 1, filteredStates.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightIndex((prev) => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (filteredStates[highlightIndex]) {
                handleSelect(filteredStates[highlightIndex]);
            }
        } else if (e.key === 'Escape') {
            dispatch(setShippingDropdownOpen(false));
            setSearch('');
        }
    };

    return (
        <div className="custom_select">
            <div className="select-active" ref={wrapperRef} style={{ position: 'relative' }}>
                <span
                    className="select2 select2-container select2-container--default select2-container--below select2-container--focus"
                    dir="ltr"
                    style={{ width: '100%' }}
                    onClick={handleToggle}
                >
                    <span className="selection">
                        <span
                            className="select2-selection select2-selection--single"
                            role="combobox"
                            aria-haspopup="true"
                            aria-expanded={isOpen}
                            tabIndex={0}
                            style={{ position: 'relative' }}
                        >
                            <span
                                className="select2-selection__rendered"
                                role="textbox"
                                aria-readonly="true"
                                title={selected}
                            >
                                {selected}
                            </span>
                            <span className="select2-selection__arrow" role="presentation">
                                <b role="presentation"></b>
                            </span>
                        </span>
                    </span>
                </span>

                {isOpen && (
                    <span
                        className="select2-container select2-container--default select2-container--open"
                        aria-hidden="false"
                        style={{
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            zIndex: 1000,
                            width: '100%',
                        }}
                    >
                        <span className="select2-dropdown select2-dropdown--below">
                            <span className="select2-search select2-search--dropdown">
                                <input
                                    ref={searchInputRef}
                                    type="search"
                                    className="select2-search__field"
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setHighlightIndex(0);
                                    }}
                                    onKeyDown={handleKeyDown}
                                    style={{
                                        margin: '0 0 15px 0',
                                        backgroundImage: 'none',
                                    }}
                                />
                            </span>
                            <span className="select2-results">
                                <ul className="select2-results__options">
                                    {filteredStates.length > 0 ? (
                                        filteredStates.map((state, index) => (
                                            <li
                                                key={state}
                                                className={`select2-results__option${state === selected ? ' select2-results__option--selected' : ''
                                                    }${index === highlightIndex ? ' select2-results__option--highlighted' : ''
                                                    }`}
                                                role="option"
                                                aria-selected={state === selected}
                                                onMouseEnter={() => setHighlightIndex(index)}
                                                onClick={() => handleSelect(state)}
                                                style={{
                                                    background:
                                                        index === highlightIndex
                                                            ? '#3BB77E'
                                                            : state === selected
                                                                ? '#e8f5ee'
                                                                : '',
                                                    color: index === highlightIndex ? '#fff' : '',
                                                }}
                                            >
                                                {state}
                                            </li>
                                        ))
                                    ) : (
                                        <li className="select2-results__option select2-results__message">
                                            No results found
                                        </li>
                                    )}
                                </ul>
                            </span>
                        </span>
                    </span>
                )}
            </div>
        </div>
    );
};

export default ShippingLocationDropdown;