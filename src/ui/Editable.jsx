/**
 * UI — Editable: an uncontrolled contentEditable cell that commits on blur.
 * It syncs its DOM text from `value` only when not focused, which avoids caret
 * jumps while typing yet still reflects external (AI/undo) updates.
 */

import React, { useEffect, useRef } from "react";

export default function Editable({
  value, onCommit, tag = "span", className = "", placeholder = "", editable, multiline,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (el && document.activeElement !== el && el.innerText !== (value || "")) {
      el.innerText = value || "";
    }
  }, [value]);

  const Tag = tag;
  return (
    <Tag
      ref={ref}
      className={`${className} ${editable ? "edt" : ""}`}
      contentEditable={!!editable}
      suppressContentEditableWarning
      data-ph={placeholder}
      onBlur={(e) => {
        const t = e.currentTarget.innerText.replace(/\n+$/, "");
        if (t !== (value || "")) onCommit(t);
      }}
      onKeyDown={(e) => {
        if (!multiline && e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); }
      }}
    />
  );
}
