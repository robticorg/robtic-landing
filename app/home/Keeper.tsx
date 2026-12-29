// The second half of the opening: the city is gone and the character holds what Robtic does, an app's server over one
// hand and a Discord chat over the other. The scroll moves it (home/scene.ts); with reduced motion
// it is a still picture under the hero.

const ART = '/rl/robtic/site/hero';
/** Two pictures of him: arms wide for a wide screen, hands in front for an upright phone. Eyes in the picture's pixels. */
const ROBOTS = [
    { name: 'wide', file: 'robot-hold', w: 1600, h: 1051, eye: 1, eyes: [[664, 354.5], [920, 354.9]] },
    { name: 'tall', file: 'robot-hold-tall', w: 1080, h: 1509, eye: 1.34, eyes: [[354.5, 471.9], [691.7, 471.9]] },
] as const;
export const KEEPER_EYES = { bot: '.hk-robot', pupil: '.hk-pupil', lid: '.hk-lid', reach: 25, middle: [0.49, 0.33], things: { server: '.hk-server', chat: '.hk-chat' } } as const;
// The lights in server.webp (640 x 744) and the dots in chat.webp (640 x 571).
const LEDS = [260, 427, 596].flatMap((y) => [0, 1, 2, 3].map((i) => [95 + i * 30.5, y + i * 2.7] as const));
const DOTS = [182, 296, 410];

export default function Keeper() {
    return (
        <div className="hk">
            <div className="hk-words">
                <div><h2>Your apps, always online</h2><p>Host your bots, websites and APIs without looking after a server.</p></div>
                <div><h2>Your Discord, taken care of</h2><p>Moderation, levels and tickets, ready in minutes.</p></div>
                <div><h2>RobTic holds it all together</h2><p>One account for your apps and your Discord server.</p></div>
            </div>
            <div className="hk-robot" aria-hidden="true">
                <picture>
                    <source media="(orientation: portrait)" srcSet={`${ART}/${ROBOTS[1].file}.webp`} width={ROBOTS[1].w} height={ROBOTS[1].h} />
                    <img className="hk-body" src={`${ART}/${ROBOTS[0].file}.webp`} alt="" width={ROBOTS[0].w} height={ROBOTS[0].h} />
                </picture>
                {ROBOTS.map((r) => (
                    <svg key={r.name} className={`hk-eyes hk-${r.name}`} viewBox={`0 0 ${r.w} ${r.h}`}>
                        {r.eyes.map(([x, y]) => (
                            <g key={x} transform={`translate(${x} ${y}) scale(${r.eye})`}>
                                <g className="hk-lid">
                                    <ellipse rx="66" ry="69" fill="#fbfcff" />
                                    <g className="hk-pupil"><ellipse rx="35" ry="40" fill="#04060c" /><circle cx="12" cy="-20" r="11" fill="#c3c7cf" /></g>
                                </g>
                            </g>
                        ))}
                    </svg>
                ))}
                <i className="hk-light hk-l1" /><i className="hk-light hk-l2" />
                <div className="hk-thing hk-server">
                    <div className="hk-float">
                        <img src={`${ART}/server.webp`} alt="" width="640" height="744" />
                        <svg viewBox="0 0 640 744">{LEDS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" style={{ animationDelay: `${-((i * 7) % 12) * 0.31}s` }} />)}</svg>
                    </div>
                </div>
                <div className="hk-thing hk-chat">
                    <div className="hk-float">
                        <img src={`${ART}/chat.webp`} alt="" width="640" height="571" />
                        <svg viewBox="0 0 640 571">{DOTS.map((x, i) => <circle key={x} cx={x} cy="301" r="38" style={{ animationDelay: `${i * 0.18}s` }} />)}</svg>
                    </div>
                </div>
            </div>
        </div>
    );
}
