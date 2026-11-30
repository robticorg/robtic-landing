// Magic UI's Orbiting Circles, ported and cut in half: two rings centred on the bottom edge of a box that hides the
// lower half, so the Robtic characters rise over the dome, travel across and set again. Pure CSS motion (.hm-orbit).

const E = '/rl/robtic/site/emojis';

interface Ring { r: number; seconds: number; reverse?: boolean; faces: string[] }

const RINGS: Ring[] = [
    { r: 290, seconds: 46, faces: ['salute', 'thinking', 'config', 'news'] },
    { r: 430, seconds: 70, reverse: true, faces: ['wow', 'reading', 'manager', 'boost', 'evel', 'angry'] },
];

export default function Orbit() {
    return (
        <div className="hm-orbit" aria-hidden="true">
            {RINGS.map((ring, k) => (
                <div className={`hm-ring${ring.reverse ? ' rev' : ''}`} key={k} style={{ ['--r' as string]: `${ring.r}`, ['--dur' as string]: `${ring.seconds}s` }}>
                    <i className="hm-ring-line" />
                    {ring.faces.map((f, i) => (
                        <img key={f} className="hm-face" src={`${E}/${f}.webp`} alt="" width={72} height={72} style={{ ['--a' as string]: `${(360 / ring.faces.length) * i}` }} />
                    ))}
                </div>
            ))}
        </div>
    );
}
