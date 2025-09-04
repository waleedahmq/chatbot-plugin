'use client';

import React from 'react';

interface ImageProps {
  src: string;
  alt: string;
  title?: string;
  fill?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  quality?: number;
  priority?: boolean;
  className?: string;
  addLoaderFunc?: boolean;
}

const BaseImage = (props: ImageProps) => {
  const {
    src,
    alt,
    fill = false,
    sizes = '100%',
    width = 0,
    height = 0,
    priority = false,
    className = '',
    style = {},
    title = '',
    quality,
    addLoaderFunc = false,
  } = props;

  const fillNonFillProps = fill ? { } : { height, width };

  return (
    <img
      src={src}
      alt={alt}
      title={title}
      style={style}
      sizes={sizes}
      className={className}
      {...fillNonFillProps}
      {...(addLoaderFunc && {
        loader: ({ src }: { src: string }) => src,
        unoptimized: true,
      })}
    />
  );
};

export default BaseImage;
