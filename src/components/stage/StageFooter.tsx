import { memo } from 'react';
import type { CSSProperties } from 'react';

interface StageFooterProps {
  wa: string;
  ig: string;
  web: string;
  yt: string;
}

const barStyle: CSSProperties = {
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  height: '6.6%',
  zIndex: 6,
  background: 'linear-gradient(90deg, #4DB32D 0%, #5EC738 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-evenly',
  padding: '0 4cqw',
  color: '#FFFFFF',
  fontFamily: 'var(--font-timer)',
  fontWeight: 600,
  fontSize: '1.65cqw',
  letterSpacing: '0.01em',
};

const itemStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.6cqw',
};

const iconStyle: CSSProperties = {
  width: '2.0cqw',
  height: '2.0cqw',
  flexShrink: 0,
};

const youtubeIconStyle: CSSProperties = {
  width: '2.2cqw',
  height: '2.2cqw',
  flexShrink: 0,
};

export const StageFooter = memo(function StageFooter({ wa, ig, web, yt }: StageFooterProps) {
  return (
    <div style={barStyle}>
      <div style={itemStyle}>
        <svg
          style={iconStyle}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          <path
            d="M9.5 9.5c.3 1.5 1.8 3.2 3.5 4 .5.2 1 0 1.3-.3l.6-.6c.3-.3.7-.3 1 0l1.1.8c.3.2.4.7.2 1-.5.9-1.6 1.5-2.7 1.3-2.5-.5-5.3-3.3-5.8-5.8-.2-1.1.4-2.2 1.3-2.7.3-.2.8-.1 1 .2l.8 1.1c.3.3.3.7 0 1l-.6.6c-.2.2-.3.5-.2.9z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
        <span>{wa}</span>
      </div>

      <div style={itemStyle}>
        <svg
          style={iconStyle}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
        <span>{ig}</span>
      </div>

      <div style={itemStyle}>
        <svg
          style={iconStyle}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span>{web}</span>
      </div>

      <div style={itemStyle}>
        <svg style={youtubeIconStyle} viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
        <span>{yt}</span>
      </div>
    </div>
  );
});
