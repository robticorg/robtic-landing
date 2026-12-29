// The second half of the opening: the city is gone and the character holds what Robtic does, an app's server over one
// hand and a Discord chat over the other. The scroll moves it (home/scene.ts); with reduced motion
// it is a still picture under the hero.

const ART = '/rl/robtic/site/hero';
// In robot-hold.webp's pixels (1600 x 1051).
const EYES = [{ x: 664.0, y: 354.5 }, { x: 920.0, y: 354.9 }];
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
                <img className="hk-body" src={`${ART}/robot-hold.webp`} alt="" width="1600" height="1051" />
                <svg className="hk-eyes" viewBox="0 0 1600 1051">
                    {EYES.map((e) => (
                        <g key={e.x} transform={`translate(${e.x} ${e.y})`}>
                            <g className="hk-lid">
                                <ellipse rx="66" ry="69" fill="#fbfcff" />
                                <g className="hk-pupil"><ellipse rx="35" ry="40" fill="#04060c" /><circle cx="12" cy="-20" r="11" fill="#c3c7cf" /></g>
                            </g>
                        </g>
                    ))}
                </svg>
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
