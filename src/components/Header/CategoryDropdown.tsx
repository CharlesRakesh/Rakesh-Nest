import { useState, useRef, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setCategoryDropdownOpen, selectCategoryDropdownValue } from '../../store/slices/navigationSlice';

const categories = [
    'All Categories',
    'Milks and Dairies',
    'Wines & Alcohol',
    'Clothing & Beauty',
    'Pet Foods & Toy',
    'Fast food',
    'Baking material',
    'Vegetables',
    'Fresh Seafood',
    'Noodles & Rice',
    'Ice cream',
];

interface CategoryDropdownProps {
    onSelect?: (category: string) => void;
}

const CategoryDropdown = ({ onSelect }: CategoryDropdownProps) => {
    // isOpen/selected are shared, single-instance UI state -> Redux `navigation` slice.
    // search/highlightIndex are per-keystroke ephemeral typeahead state -> stay local
    // (dispatching an action on every keypress would be wasteful and adds no value).
    const isOpen = useAppSelector((state) => state.navigation.categoryDropdownOpen);
    const selected = useAppSelector((state) => state.navigation.categoryDropdownSelected);
    const dispatch = useAppDispatch();

    const [search, setSearch] = useState('');
    const [highlightIndex, setHighlightIndex] = useState(0);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                dispatch(setCategoryDropdownOpen(false));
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

    const filteredCategories = categories.filter((cat) =>
        cat.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = (cat: string) => {
        dispatch(selectCategoryDropdownValue(cat));
        setSearch('');
        onSelect?.(cat);
    };

    const handleToggle = () => {
        dispatch(setCategoryDropdownOpen(!isOpen));
        setHighlightIndex(0);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightIndex((prev) => Math.min(prev + 1, filteredCategories.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightIndex((prev) => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (filteredCategories[highlightIndex]) {
                handleSelect(filteredCategories[highlightIndex]);
            }
        } else if (e.key === 'Escape') {
            dispatch(setCategoryDropdownOpen(false));
            setSearch('');
        }
    };

    return (
        <div className="select-active" ref={wrapperRef} style={{ position: 'relative' }}>
            <span
                className="select2 select2-container select2-container--default"
                dir="ltr"
                style={{ width: '170px' }}
                onClick={handleToggle}
            >
                <span className="selection">
                    <span
                        className="select2-selection select2-selection--single"
                        role="combobox"
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        tabIndex={0}
                        style={{ cursor: 'pointer', width: 'auto' }}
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
                        display: 'block',
                    }}
                >
                    <span
                        className="select2-dropdown select2-dropdown--below"
                        style={{
                            display: 'block',
                            position: 'relative',
                            top: '0px',
                            left: '0px',
                            borderRadius: 5,
                            borderColor: 'rgb(236, 236, 236)',
                            
                        }}
                    >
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
                                {filteredCategories.length > 0 ? (
                                    filteredCategories.map((cat, index) => (
                                        <li
                                            key={cat}
                                            className={`select2-results__option${cat === selected ? ' select2-results__option--selected' : ''
                                                }${index === highlightIndex ? ' select2-results__option--highlighted' : ''
                                                }`}
                                            role="option"
                                            aria-selected={cat === selected}
                                            onMouseEnter={() => setHighlightIndex(index)}
                                            onClick={() => handleSelect(cat)}
                                            style={{
                                                background:
                                                    index === highlightIndex
                                                        ? '#3BB77E'
                                                        : cat === selected
                                                            ? '#e8f5ee'
                                                            : '',
                                                color: index === highlightIndex ? '#fff' : '',
                                            }}
                                        >
                                            {cat}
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
    );
};

export default CategoryDropdown;
