import { useTranslation } from '../../hooks/useTranslation.js';
import Skeleton from '../skeleton/Skeleton.jsx';
import StatusBadge from '../status-badge/StatusBadge.jsx';

// Status badge of a gated platform, or its skeleton until the server answers.
export default function PlatformBadge({ isLoading = false, badgeKey = null, tone = null }) {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <>
        <Skeleton variant="badge" />
        <span className="visually-hidden">{t('status.loading')}</span>
      </>
    );
  }

  return badgeKey ? <StatusBadge tone={tone}>{t(badgeKey)}</StatusBadge> : null;
}
