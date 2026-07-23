"use client";

import React, { useRef, useEffect } from "react";
import JoditEditor from "jodit-react";

export default function RichTextEditor({ value, onChange }: any) {
  const editor = useRef(null);

  const config = {
    readonly: false,
    height: 400,
    uploader: { insertImageAsBase64URI: true },
  };

  return (
    <div>
      <JoditEditor
        ref={editor}
        value={value}
        config={config}
        onBlur={(newContent) => {
          onChange(newContent);   // ✅ MUST CALL onChange
        }}
        onChange={() => {}}
      />
    </div>
  );
}
