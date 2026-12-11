import { useId } from 'react';
import { QR_QUIET_ZONE } from '../../config/qr.js';
import { getQrLogo } from '../../utils/qrLogo.js';
import './QrCode.css';

function Logo({ url, codeSize }) {
  const clipId = useId();
  const { center, ringRadius, imageRadius } = getQrLogo(codeSize);

  return (
    <>
      <clipPath id={clipId}>
        <circle cx={center} cy={center} r={imageRadius} />
      </clipPath>
      <circle className="qr-code__paper" cx={center} cy={center} r={ringRadius} />
      <image
        href={url}
        x={center - imageRadius}
        y={center - imageRadius}
        width={2 * imageRadius}
        height={2 * imageRadius}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />
    </>
  );
}

// hasQuietZone: true makes the quiet zone part of the element's size; otherwise it is painted
// around it. A logo needs a code made with error correction H.
export default function QrCode({ code, label, className, logoUrl = null, hasQuietZone = false }) {
  const inset = hasQuietZone ? QR_QUIET_ZONE : 0;
  const viewSide = code.size + 2 * inset;
  const paperSide = code.size + 2 * QR_QUIET_ZONE;

  return (
    <svg
      className={`qr-code ${className}`}
      viewBox={`${-inset} ${-inset} ${viewSide} ${viewSide}`}
      role="img"
      aria-label={label}
    >
      <rect
        className="qr-code__paper"
        x={-QR_QUIET_ZONE}
        y={-QR_QUIET_ZONE}
        width={paperSide}
        height={paperSide}
        shapeRendering="crispEdges"
      />
      <path className="qr-code__ink" d={code.path} shapeRendering="crispEdges" />
      {logoUrl && <Logo url={logoUrl} codeSize={code.size} />}
    </svg>
  );
}
