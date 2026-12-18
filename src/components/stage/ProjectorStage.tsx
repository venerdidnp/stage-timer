import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { DisplayPayload } from '../../types';
import { StageBackground } from './StageBackground';
import { StageFooter } from './StageFooter';

interface ProjectorStageProps {
  payload: DisplayPayload;
  fill?: boolean;
  isPreview?: boolean;
}

const contentStyle: CSSProperties = {
  position: 'absolute',
  left: '31.5%',
  top: '29.5%',
  width: '37%',
  height: '44%',
  zIndex: 5,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  pointerEvents: 'none',
  padding: '1cqw',
};

const labelStyle: CSSProperties = {
  fontFamily: 'var(--font-ui)',
  fontWeight: 800,
  fontSize: '2.1cqw',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: '#3B7A2C',
  marginBottom: '0.5cqw',
  lineHeight: 1.15,
  maxWidth: '95%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
};

export function ProjectorStage({ payload, fill = false, isPreview = false }: ProjectorStageProps) {
  const rawId = useId();
  const uid = `stage${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <div className={fill ? 'stage-wrapper stage-wrapper--fill' : 'stage-wrapper'}>
      {payload.customBgDataUrl ? (
        <img
          src={payload.customBgDataUrl}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1,
          }}
        />
      ) : (
        <StageBackground uid={uid} />
      )}

      <div style={contentStyle}>
        {payload.paused ? (
          <div
            style={{
              fontFamily: 'var(--font-ui)',
              fontWeight: 800,
              fontSize: '1.5cqw',
              letterSpacing: '0.18em',
              color: '#B45309',
              backgroundColor: 'rgba(254, 243, 199, 0.95)',
              border: '1px solid rgba(180, 83, 9, 0.35)',
              padding: '0.35cqw 1.1cqw',
              borderRadius: '9999px',
              marginBottom: '0.7cqw',
            }}
          >
            DIJEDA
          </div>
        ) : null}
        {payload.labelText ? <div style={labelStyle}>{payload.labelText}</div> : null}
        <div
          className={payload.pulse ? 'timer-font animate-warning-pulse' : 'timer-font'}
          style={{
            fontWeight: 700,
            fontSize: `${payload.fontSizeCqw}cqw`,
            lineHeight: 1,
            color: payload.color,
            transition: 'color 0.3s ease',
          }}
        >
          {payload.text}
        </div>
      </div>

      {payload.showFooter ? (
        <StageFooter wa={payload.footerWA} ig={payload.footerIG} web={payload.footerWeb} yt={payload.footerYT} />
      ) : null}

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 50,
          backgroundColor: isPreview ? 'rgba(2, 6, 23, 0.72)' : '#000000',
          opacity: payload.blackout ? 1 : 0,
          transition: 'opacity 0.25s ease',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {isPreview && payload.blackout ? (
          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '2.1cqw',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#FFFFFF',
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              padding: '0.8cqw 1.8cqw',
              borderRadius: '9999px',
            }}
          >
            BLACKOUT AKTIF (B)
          </span>
        ) : null}
      </div>
    </div>
  );
}
