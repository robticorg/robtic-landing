// The look of the painted world: Home, Hosting, Discord, the robot and the "not found" page.
//
//     To change season, change this one line: 'normal' or 'winter'.
//
// The normal pictures are never touched. A winter picture has the same name and the same size as its normal twin and lives
// in public/rl/robtic/site/winter/, so nothing else on a page changes: positions, eyes and motion are the same in both.
export const SEASON = 'winter' as 'normal' | 'winter';

export const WINTER = SEASON !== 'normal';

// The pictures that have a winter twin; the others (the skies, the shield, the chat) are the same all year.
const TWINS = new Set([
    'isles-wide', 'isles-tall', 'isles-wide-lit', 'isles-tall-lit', 'isle-hosting', 'isle-discord',
    'gate-wide', 'gate-wide-lit', 'gate-tall', 'gate-tall-lit',
    'house-wide', 'house-wide-lit', 'house-tall', 'house-tall-lit', 'hall-wide', 'hall-tall',
    'city-wide', 'city-tall', 'robot', 'robot-hold', 'robot-hold-tall',
    'plan-personal', 'plan-developers', 'plan-servers', 'plan-communities', 'plan-team', 'plan-org', 'ask',
    'robot-sit', 'robot-sitting', 'robot-peek', '404',
]);

/** This season's version of a normal picture, given by its normal address. */
export function art(url: string): string {
    const name = /([^/]+)\.webp(?:\?.*)?$/.exec(url)?.[1];
    return WINTER && name && TWINS.has(name) ? `/rl/robtic/site/winter/${name}.webp` : url;
}
