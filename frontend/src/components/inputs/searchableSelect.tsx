import { useEffect, useRef, useState } from "react";
import { classes } from "../../constants";
import { createPortal } from "react-dom";

type Option = {
    id: string
    value: string
};

type SearchableSelectProps = {
    label?: string
    required?: boolean
    options: Option[]
    value: string
    onChange: (id: string) => void
    placeholder?: string
    disabled?: boolean
    searchable?: boolean
};

const SearchableSelect = ({ label, required, options, value, onChange, placeholder, disabled, searchable = false }: SearchableSelectProps) => {
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [highlightIndex, setHighlightIndex] = useState<number>(-1);
    const containerRef = useRef<HTMLDivElement>(null);
    const selected = options.find(o => o.id === value);
    const filtered = searchable ? (query === "" ? options : options.filter(o => o.value.toLowerCase().includes(query.toLowerCase()))) : options;
    const optionRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, width: 0 });
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (highlightIndex >= 0) {
            optionRefs.current[highlightIndex]?.scrollIntoView({
                block: "nearest",
            });
        }
    }, [highlightIndex]);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const target = e.target as Node;

            if (
                !containerRef.current?.contains(target) &&
                !dropdownRef.current?.contains(target)
            ) {
                setOpen(false);
                setQuery("");
            }
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!open) {
            return;
        }
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setHighlightIndex(prev => prev < filtered.length - 1 ? prev + 1 : 0);
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlightIndex(prev => prev > 0 ? prev - 1 : filtered.length - 1);
        }
        else if (e.key === "Enter" && highlightIndex >= 0) {
            const option = filtered[highlightIndex];
            onChange(option.id);
            setOpen(false);
            setQuery("");
        }
    };

    return (
        <div className="flex-1">
            {label &&
                <label className={`${classes.label} ${disabled ? "text-gray-500" : ""}`}>{label} {required && <span className="text-red-900">*</span>}</label>
            }
            <div ref={containerRef} className={`relative ${disabled ? "cursor-default" : "cursor-pointer"}`}>
                <div
                    onClick={() => {
                        if (disabled) return;
                        const rect = containerRef.current?.getBoundingClientRect();
                        if (rect) {
                            setDropdownPos({
                                top: rect.bottom + window.scrollY,
                                left: rect.left + window.scrollX,
                                width: rect.width,
                            });
                        }
                        setOpen(prev => !prev);
                    }}
                >
                    <input
                        disabled={disabled}
                        readOnly={!searchable}
                        value={open ? query : selected?.value || ""}
                        placeholder={placeholder}
                        onChange={(e) => {
                            if (!searchable) return;
                            setQuery(e.target.value);
                            setOpen(true);
                            setHighlightIndex(-1);
                        }}
                        onKeyDown={handleKeyDown}
                        className={`${classes.input}`}
                    />
                    <i className={`ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 ${disabled ? "text-gray-500" : "text-black"} text-lg transition-transform ${open ? "rotate-180" : ""}`} />
                </div>
                {open && !disabled &&
                    createPortal(
                        <div
                            ref={dropdownRef}
                            style={{
                                position: "absolute",
                                top: dropdownPos.top,
                                left: dropdownPos.left,
                                width: dropdownPos.width,
                                zIndex: 9999,
                            }}
                            className="bg-white border border-gray-200 rounded-lg shadow-lg mt-1 max-h-60 overflow-auto"
                        >
                            {filtered.length === 0 && (
                                <div className="px-3 py-2 text-gray-500 text-sm"> No results </div>
                            )}
                            {filtered.map((option, index) => {
                                const isSelected = option.id === value;
                                const isActive = index === highlightIndex;

                                return (
                                    <div
                                        key={option.id}
                                        ref={(el) => { optionRefs.current[index] = el; }}
                                        onClick={() => {
                                            onChange(option.id);
                                            setQuery("");
                                            setOpen(false);
                                        }}
                                        className={`px-3 py-2 text-sm cursor-pointer ${isActive ? "bg-emerald-50" : ""} ${isSelected ? "font-semibold text-emerald-600 bg-emerald-100" : ""} hover:bg-gray-100`}
                                    >
                                        {option.value}
                                    </div>
                                );
                            })}
                        </div>,
                        document.body
                    )
                }
            </div>
        </div>
    );
};



export default SearchableSelect;
