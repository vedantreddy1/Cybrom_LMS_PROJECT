"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";

interface HighlightTitleProps {
  defaultTitle?: string;
  defaultHighlight?: string;
  highlightColor?: string;
}

export default function HighlightTitle({
  defaultTitle = "",
  defaultHighlight = "",
  highlightColor = "#FF5300",
}: HighlightTitleProps) {
  const [title, setTitle] = useState(defaultTitle);
  const [highlightWord, setHighlightWord] = useState(defaultHighlight);

  // Check if highlight word exists in the title
  const isValidHighlight = title.includes(highlightWord) && highlightWord.trim() !== "";

  const renderTitle = () => {
    if (!isValidHighlight) return title;

    // Split title by highlight word
    const parts = title.split(new RegExp(`(${highlightWord})`, "g"));

    return parts.map((part, idx) =>
      part === highlightWord ? (
        <span key={idx} style={{ color: highlightColor }}>
          {part}
        </span>
      ) : (
        <span key={idx}>{part}</span>
      )
    );
  };

  return (
  <div className="space-y-4 m-16">
  {/* Title Input */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Title
    </label>
    <Input
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      placeholder="Enter title"
    />
  </div>

  {/* Highlight Word Input */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Highlight Word
    </label>
    <Input
      value={highlightWord}
      onChange={(e) => setHighlightWord(e.target.value)}
      placeholder="Word to highlight"
    />
  </div>

  {/* Warning if highlight word not found */}
  {!isValidHighlight && highlightWord.trim() !== "" && (
    <p className="text-sm text-red-500">Highlight word not found in title</p>
  )}

  {/* Render Highlighted Title */}
  <div className="mt-2 text-2xl font-bold">{renderTitle()}</div>
</div>

  );
}
