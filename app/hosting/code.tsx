import type { ReactNode } from 'react';

// The code samples of the Hosting page: the editor over the server hall (Bring.tsx) and the panel's editor (Panel.tsx).

/** Syntax colours for the code samples. */
const Kx = ({ children }: { children: ReactNode }) => <span className="k">{children}</span>;
const Sx = ({ children }: { children: ReactNode }) => <span className="s">{children}</span>;
const Fx = ({ children }: { children: ReactNode }) => <span className="f">{children}</span>;
const Vx = ({ children }: { children: ReactNode }) => <span className="v">{children}</span>;
const Cx = ({ children }: { children: ReactNode }) => <span className="c">{children}</span>;

export const CODE: Record<string, { file: string; lang: string; lines: ReactNode[] }> = {
    'discord.js': {
        file: 'index.js', lang: 'JavaScript',
        lines: [
            <><Kx>const</Kx> {'{'} Client, GatewayIntentBits {'}'} = <Fx>require</Fx>(<Sx>'discord.js'</Sx>);</>,
            <><Kx>const</Kx> client = <Kx>new</Kx> <Fx>Client</Fx>({'{'} intents: [GatewayIntentBits.Guilds] {'}'});</>,
            <></>,
            <>client.<Fx>once</Fx>(<Sx>'ready'</Sx>, () =&gt; console.<Fx>log</Fx>(<Sx>`${'{'}client.user.tag{'}'} is online`</Sx>));</>,
            <>client.<Fx>login</Fx>(process.env.<Vx>DISCORD_TOKEN</Vx>);</>,
        ],
    },
    'discord.py': {
        file: 'main.py', lang: 'Python',
        lines: [
            <><Kx>import</Kx> os, discord</>,
            <></>,
            <>client = discord.<Fx>Client</Fx>(intents=discord.Intents.<Fx>default</Fx>())</>,
            <></>,
            <>@client.event</>,
            <><Kx>async def</Kx> <Fx>on_ready</Fx>():</>,
            <>    <Fx>print</Fx>(<Sx>f"{'{'}client.user{'}'} is online"</Sx>)</>,
            <></>,
            <>client.<Fx>run</Fx>(os.environ[<Sx>"DISCORD_TOKEN"</Sx>])</>,
        ],
    },
    TypeScript: {
        file: 'index.ts', lang: 'TypeScript',
        lines: [
            <><Kx>import</Kx> {'{'} Client, Events {'}'} <Kx>from</Kx> <Sx>'discord.js'</Sx>;</>,
            <></>,
            <><Kx>const</Kx> client = <Kx>new</Kx> <Fx>Client</Fx>({'{'} intents: [<Sx>'Guilds'</Sx>] {'}'});</>,
            <>client.<Fx>once</Fx>(Events.ClientReady, (c) =&gt; console.<Fx>log</Fx>(<Sx>`${'{'}c.user.tag{'}'} is online`</Sx>));</>,
            <><Kx>await</Kx> client.<Fx>login</Fx>(process.env.<Vx>DISCORD_TOKEN</Vx>);</>,
        ],
    },
    Bun: {
        file: 'server.ts', lang: 'Bun',
        lines: [
            <><Cx>// An API next to your bot, on your own domain.</Cx></>,
            <>Bun.<Fx>serve</Fx>({'{'}</>,
            <>  port: <Vx>3000</Vx>,</>,
            <>  <Fx>fetch</Fx>: () =&gt; Response.<Fx>json</Fx>({'{'} status: <Sx>'ok'</Sx> {'}'}),</>,
            <>{'}'});</>,
        ],
    },
};
export const LANGS = Object.keys(CODE);
