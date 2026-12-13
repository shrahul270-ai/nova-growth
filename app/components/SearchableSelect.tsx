"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";

interface SearchableSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
}

export default function SearchableSelect({
  label,
  value,
  options,
  onChange,
  placeholder = "Select an option",
  searchPlaceholder,
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input automatically when dropdown opens
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    } else {
      setSearchQuery("");
    }
  }, [isOpen]);

  // Handle click outside to close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchQuery("");
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Handle keyboard navigation (Escape, Enter)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      setSearchQuery("");
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredOptions.length > 0) {
        handleSelect(filteredOptions[0]);
      } else {
        setIsOpen(false);
        setSearchQuery("");
      }
    }
  };

  // Filter options based on typed query
  const filteredOptions = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) {
      return options;
    }
    return options.filter((opt) => opt.toLowerCase().includes(trimmed));
  }, [options, searchQuery]);

  const handleSelect = (option: string) => {
    onChange(option);
    setSearchQuery("");
    setIsOpen(false);
  };

  const handleTriggerClick = () => {
    setIsOpen(!isOpen);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultOption = options[0];
    onChange(defaultOption);
    setSearchQuery("");
    setIsOpen(false);
  };

  const isCustomSelected = value && value !== options[0];
  const dynamicPlaceholder =
    searchPlaceholder || `Search ${label.toLowerCase()}...`;

  return (
    <div className="relative text-xs font-sans" ref={containerRef}>
      <label className="block text-[#020C21] text-xs font-bold mb-1.5">
        {label}
      </label>

      {/* Main Box */}
      <div className="relative flex items-center">
        {isOpen ? (
          // Active Search Input directly in the box when dropdown is open
          <div className="w-full relative flex items-center">
            <span className="absolute left-2.5 text-[#59627E] text-xs pointer-events-none">
              🔍
            </span>
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={dynamicPlaceholder}
              className="w-full bg-white border border-[#4A78B0] ring-2 ring-[#4A78B0]/15 rounded-xl pl-8 pr-12 py-2 text-xs font-semibold text-[#020C21] placeholder-[#59627E] focus:outline-none transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-7 text-[#59627E] hover:text-[#020C21] text-xs cursor-pointer px-1"
                title="Clear search"
              >
                ✕
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-2 text-[#59627E] hover:text-[#020C21] cursor-pointer p-0.5"
              tabIndex={-1}
            >
              <svg
                className="w-3.5 h-3.5 text-[#4A78B0] rotate-180 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        ) : (
          // Closed Trigger Button
          <button
            type="button"
            onClick={handleTriggerClick}
            aria-haspopup="listbox"
            aria-expanded={false}
            className="w-full bg-[#F3F8FC] hover:bg-white border border-[#DDE4EE] hover:border-[#4A78B0]/60 rounded-xl pl-3 pr-8 py-2 text-left text-xs font-medium text-[#020C21] flex items-center justify-between transition-all cursor-pointer select-none shadow-2xs"
          >
            <span className="truncate">{value || placeholder}</span>
            <div className="absolute right-2.5 flex items-center gap-1">
              {isCustomSelected && (
                <span
                  role="button"
                  tabIndex={0}
                  onClick={handleClear}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleClear(e as unknown as React.MouseEvent);
                    }
                  }}
                  title="Reset to default"
                  className="text-[#59627E] hover:text-[#020C21] text-xs px-0.5 cursor-pointer"
                >
                  ✕
                </span>
              )}
              <svg
                className="w-3.5 h-3.5 text-[#59627E] transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </button>
        )}
      </div>

      {/* Dropdown Options List */}
      {isOpen && (
        <div className="absolute left-0 right-0 mt-1.5 z-50 bg-white/95 backdrop-blur-md border border-[#DDE4EE] rounded-2xl shadow-xl overflow-hidden py-1 animate-in fade-in zoom-in-95 duration-100 min-w-[210px]">
          <div className="max-h-56 overflow-y-auto overflow-x-hidden py-0.5 text-xs divide-y divide-[#DDE4EE]/60">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = opt === value;
                return (
                  <button
                    key={opt}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelect(opt);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#E6EDF6] text-[#020C21] font-bold"
                        : "text-[#4D5B77] hover:bg-[#F3F8FC] hover:text-[#020C21]"
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {isSelected && (
                      <span className="text-[#4A78B0] text-xs font-black">✓</span>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="px-3 py-3 text-center text-[#59627E] text-xs">
                No matching results found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
