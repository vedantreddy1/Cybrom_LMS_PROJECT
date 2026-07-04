"use client";

import React from "react";

interface Props {
  content: string;
}

export default function RichTextViewer({ content }: Props) {
  return <div dangerouslySetInnerHTML={{ __html: content }} />;
}
