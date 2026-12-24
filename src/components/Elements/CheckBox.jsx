import React from "react";

function CheckBox(props) {
  const { id, name, label, children, ...rest } = props;

  return (
    <>
      <label
        htmlFor={id || name}
        className="flex items-center gap-2 text-sm text-gray-01"
      >
        <input
          id={id || name}
          name={name}
          type="checkbox"
          className="h-4 w-4 rounded border-gray-04 accent-primary cursor-pointer"
          {...rest}
        />
        {label || children}
      </label>
    </>
  );
}

export default CheckBox;
