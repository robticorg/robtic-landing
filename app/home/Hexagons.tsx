import { useId } from 'react';

// The hero's background: a honeycomb of thin lines (Magic UI's Hexagon Pattern, ported to plain SVG + the site's CSS).
// Flat-top hexagons tile as one SVG <pattern>; a few cells are filled on top and glow in turn. The edges fade out with
// a mask in CSS (.hm-hex), so the pattern sits behind the title without boxing it in.

const R = 34; // centre to corner
const H = Math.sqrt(3) * R; // a hexagon's height

function corners(cx: number, cy: number): string {
    return Array.from({ length: 6 }, (_, i) => {
        const a = (i * 60 * Math.PI) / 180;
        return `${(cx + R * Math.cos(a)).toFixed(2)},${(cy + R * Math.sin(a)).toFixed(2)}`;
    }).join(' ');
}

/** The centre of a cell: even columns sit half a row lower than odd ones (as the pattern tile draws them). */
function centre(col: number, row: number): [number, number] {
    return [R + col * 1.5 * R, (col % 2 === 0 ? H / 2 : 0) + row * H];
}

export default function Hexagons({ lit = [], className = '' }: { lit?: Array<[number, number]>; className?: string }) {
    const id = useId().replace(/:/g, '');
    return (
        <svg className={`hm-hex ${className}`} aria-hidden="true">
            <defs>
                <pattern id={`hx${id}`} width={3 * R} height={H} patternUnits="userSpaceOnUse">
                    <polygon points={corners(R, H / 2)} />
                    <polygon points={corners(2.5 * R, 0)} />
                    <polygon points={corners(2.5 * R, H)} />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#hx${id})`} />
            {lit.map(([c, r], i) => {
                const [x, y] = centre(c, r);
                return <polygon key={`${c}-${r}`} className="hm-hex-on" points={corners(x, y)} style={{ animationDelay: `${(i * 1.7) % 9}s` }} />;
            })}
        </svg>
    );
}
