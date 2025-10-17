import React from 'react';

export interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: 'small' | 'medium' | 'large';
  /** Button contents */
  label: string;
  /** Optional click handler */
  onClick?: () => void;
}

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  size = 'medium',
  backgroundColor,
  label,
  ...props
}: ButtonProps) => {
  // 基础样式
  const baseClasses = [
    'inline-block',
    'cursor-pointer',
    'border-0',
    'rounded-3xl', // 3em border-radius
    'font-bold', // font-weight: 700
    'leading-none', // line-height: 1
    'font-sans', // 使用 Tailwind 默认字体栈
  ];

  // 主题样式
  const themeClasses = primary
    ? ['bg-indigo-600', 'text-white'] // primary theme
    : [
        'bg-transparent',
        'text-gray-800',
        'ring-1',
        'ring-inset',
        'ring-gray-300',
      ]; // secondary theme with inset shadow

  // 尺寸样式
  const sizeClasses = {
    small: ['px-4', 'py-2.5', 'text-xs'], // padding: 10px 16px, font-size: 12px
    medium: ['px-5', 'py-3', 'text-sm'], // padding: 11px 20px, font-size: 14px
    large: ['px-6', 'py-3', 'text-base'], // padding: 12px 24px, font-size: 16px
  };

  const className = [
    ...baseClasses,
    ...themeClasses,
    ...sizeClasses[size],
  ].join(' ');

  return (
    <button
      type="button"
      className={className}
      style={backgroundColor ? { backgroundColor } : undefined}
      {...props}
    >
      {label}
    </button>
  );
};
