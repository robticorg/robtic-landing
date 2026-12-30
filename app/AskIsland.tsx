import { art } from '@/lib/season';
import Sitter from './Sitter';

// The painted island with a building shaped like a question mark, slowly floating; with the character sitting on it (/faq).

export default function AskIsland({ sitter = false, lazy = false }: { sitter?: boolean; lazy?: boolean }) {
    return (
        <div className="ask" aria-hidden="true">
            <div className="ask-float">
                <img src={art('/rl/robtic/site/hero/ask.webp')} alt="" width={900} height={1490} loading={lazy ? 'lazy' : 'eager'} />
                {sitter ? <div className="ask-seat"><Sitter /></div> : null}
            </div>
        </div>
    );
}
