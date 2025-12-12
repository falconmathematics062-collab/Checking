
import React from 'react';

export const renderWithSuperscripts = (text: string | undefined | null): React.ReactNode => {
  if (!text) return text;

  const superscriptMap: { [key: string]: string } = {
    '²': '2', '³': '3', '¹': '1', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁰': '0',
  };
  
  // Split by `^` followed by simple numbers/variables, or by unicode superscript chars
  const parts = text.split(/(\^[\w\d.-]+|²|³|¹|⁴|⁵|⁶|⁷|⁸|⁹|⁰)/g);

  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        if (part.startsWith('^')) {
          return <sup key={i}>{part.substring(1)}</sup>;
        }
        if (superscriptMap[part]) {
          return <sup key={i}>{superscriptMap[part]}</sup>;
        }
        return part;
      })}
    </>
  );
};
