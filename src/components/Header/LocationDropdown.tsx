import { useState, useRef, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setLocationDropdownOpen, selectLocationDropdownValue } from '../../store/slices/navigationSlice';

const locations = [
    'Your Location',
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

interface LocationDropdownProps {
    onSelect?: (location: string) => void;
}

const LocationDropdown = ({ onSelect }: LocationDropdownProps) => {
    // isOpen/selected are shared, single-instance UI state -> Redux `navigation` slice.
    // search/highlightIndex are per-keystroke ephemeral typeahead state -> stay local.
    const isOpen = useAppSelector((state) => state.navigation.locationDropdownOpen);
    const selected = useAppSelector((state) => state.navigation.locationDropdownSelected);
    const dispatch = useAppDispatch();

    const [search, setSearch] = useState('');
    const [highlightIndex, setHighlightIndex] = useState(0);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                dispatch(setLocationDropdownOpen(false));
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

    const filteredLocations = locations.filter((loc) =>
        loc.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = (loc: string) => {
        dispatch(selectLocationDropdownValue(loc));
        setSearch('');
        onSelect?.(loc);
    };

    const handleToggle = () => {
        dispatch(setLocationDropdownOpen(!isOpen));
        setHighlightIndex(0);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightIndex((prev) => Math.min(prev + 1, filteredLocations.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightIndex((prev) => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (filteredLocations[highlightIndex]) {
                handleSelect(filteredLocations[highlightIndex]);
            }
        } else if (e.key === 'Escape') {
            dispatch(setLocationDropdownOpen(false));
            setSearch('');
        }
    };

    return (
        <div className="select-active" ref={wrapperRef} style={{ position: 'relative' }}>
            <span
                className="select2 select2-container select2-container--default"
                dir="ltr"
                style={{ minWidth: 'none', maxWidth: 'none', marginRight: '20px' }}
                onClick={handleToggle}
            >
                <span className="selection">
                    <span
                        className="select2-selection select2-selection--single"
                        role="combobox"
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        tabIndex={0}
                        style={{position: 'relative'}}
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
                                {filteredLocations.length > 0 ? (
                                    filteredLocations.map((loc, index) => (
                                        <li
                                            key={loc}
                                            className={`select2-results__option${loc === selected ? ' select2-results__option--selected' : ''
                                                }${index === highlightIndex ? ' select2-results__option--highlighted' : ''
                                                }`}
                                            role="option"
                                            aria-selected={loc === selected}
                                            onMouseEnter={() => setHighlightIndex(index)}
                                            onClick={() => handleSelect(loc)}
                                            style={{
                                                background:
                                                    index === highlightIndex
                                                        ? '#3BB77E'
                                                        : loc === selected
                                                            ? '#e8f5ee'
                                                            : '',
                                                color: index === highlightIndex ? '#fff' : '',
                                            }}
                                        >
                                            {loc}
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

export default LocationDropdown;