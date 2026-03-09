import React, { forwardRef, useRef, useImperativeHandle } from "react";

const SearchInput = forwardRef(({ onSearch }, ref) => {

  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focusInput() {
      inputRef.current.focus();
    }
  }));

  return (
    <input
      ref={inputRef}
      placeholder="Search the product"
      onChange={(e) => onSearch(e.target.value)}
    />
  );
});

export default SearchInput;