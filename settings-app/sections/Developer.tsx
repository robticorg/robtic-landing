import { useEffect, useState } from 'react';
import { useSettings } from '../Popup';

// Settings -> Developer: Developer Mode. Kept by Robtic Discord (same site, /discord/api/main/me/prefs); when it's on,
// each server's page on the Discord dashboard shows a Developers section (API keys, API usage). An open dashboard
// hears 'robtic:account-changed' and shows or hides the section at once.
const URL = '/discord/api/main/me/prefs';

async function call(method: 'GET' | 'PUT', body?: unknown): Promise<{ developerMode: boolean }> {
    const r = await fetch(URL, {
        method,
        credentials: 'same-origin',
        headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
        body: body ? JSON.stringify(body) : undefined,
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error((data as { error?: string }).error || 'Robtic Discord can’t be reached right now.');
    return data as { developerMode: boolean };
}

export default function DeveloperSettings() {
    const { toast } = useSettings();
    const [on, setOn] = useState<boolean | null>(null);
    const [pending, setPending] = useState(false);

    useEffect(() => {
        call('GET').then((r) => setOn(r.developerMode), (e: Error) => { setOn(false); toast('err', e.message); });
    }, [toast]);

    const set = async (next: boolean) => {
        setPending(true);
        try {
            const r = await call('PUT', { developerMode: next });
            setOn(r.developerMode);
            window.dispatchEvent(new Event('robtic:account-changed'));
            toast('ok', r.developerMode ? 'Developer Mode is on.' : 'Developer Mode is off.');
        } catch (e) {
            toast('err', (e as Error).message);
        } finally {
            setPending(false);
        }
    };

    return (
        <>
            <header className="st-head">
                <h1>Developer</h1>
                <p>Tools for people who build their own bots and apps on top of Robtic.</p>
            </header>
            <section className="st-card">
                {on === null ? <div className="st-spin" /> : (
                    <label className="st-switch">
                        <span>
                            Developer Mode
                            <small className="st-switch-hint">Shows a Developers section on your Discord servers’ pages: API keys for Robtic’s bots and how much they’re used.</small>
                        </span>
                        <input type="checkbox" role="switch" checked={on} disabled={pending} onChange={(e) => set(e.target.checked)} />
                        <i aria-hidden="true" />
                    </label>
                )}
            </section>
        </>
    );
}
