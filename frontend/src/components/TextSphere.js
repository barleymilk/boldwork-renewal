import React, { useEffect, useRef } from 'react';
import TagCloud from 'TagCloud';
import '../assets/TextSphere.css';

const TextSphere = ({ whole_keywords }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const texts = (whole_keywords ?? []).map(([word]) => word);
    if (!containerRef.current || texts.length === 0) return;
    const cloud = TagCloud(containerRef.current, texts, {
      radius: 220,
      maxSpeed: 'normal',
      initSpeed: 'normal',
      keep: false,
    });
    return () => cloud.destroy();
  }, [whole_keywords]);

  return (
    <div className="text-sphere">
      <span ref={containerRef} />
    </div>
  );
};

export default TextSphere;
