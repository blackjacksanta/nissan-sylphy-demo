import { STORY_CHAPTERS } from '../../data/sylphyData';
import { MagneticButton } from './MagneticButton';

interface MinimalNavProps {
  chapterIndex: number;
  onReserveClick: () => void;
}

export function MinimalNav({ chapterIndex, onReserveClick }: MinimalNavProps) {
  const current = STORY_CHAPTERS[chapterIndex] ?? STORY_CHAPTERS[0];

  return (
    <header className="nav-minimal">
      <a href="#top" className="brand-mark">
        <span className="brand-nissan">Nissan</span>
        <span className="brand-divider" />
        <span className="brand-model">Sylphy</span>
      </a>

      <div className="nav-actions">
        <span className="nav-chapter-readout">
          {current.index} / {current.title}
        </span>
        <MagneticButton onClick={onReserveClick}>
          Reserve
        </MagneticButton>
      </div>
    </header>
  );
}
