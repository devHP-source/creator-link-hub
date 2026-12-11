import { useCallback, useRef, useState } from 'react';
import { site } from '../config/site.js';
import { DISCORD_STATUS } from '../config/discord.js';
import { DESKTOP_MEDIA_QUERY } from '../config/layout.js';
import { SKELETON_MIN_MS } from '../config/timing.js';
import { useDiscordStatus } from '../hooks/useDiscordStatus.js';
import { useLatestVideo } from '../hooks/useLatestVideo.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { useMinimumDelay } from '../hooks/useMinimumDelay.js';
import { useYouTubeStats } from '../hooks/useYouTubeStats.js';
import Background from '../components/background/Background.jsx';
import Header from '../components/header/Header.jsx';
import BentoGrid from '../components/bento-grid/BentoGrid.jsx';
import LinkList from '../components/link-list/LinkList.jsx';
import Footer from '../components/footer/Footer.jsx';
import DiscordModal from '../components/discord-modal/DiscordModal.jsx';
import './HomePage.css';

export default function HomePage() {
  // Fetched once here so the mobile list and the desktop grid share one poller.
  const youtubeStats = useYouTubeStats(site.fallbackSubscribers);
  const discordStatus = useDiscordStatus();
  const isReady = useMinimumDelay(SKELETON_MIN_MS); // here, so resizing never replays the skeletons
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);
  const latestVideo = useLatestVideo(isDesktop);
  const [isDiscordModalOpen, setIsDiscordModalOpen] = useState(false);
  const discordTriggerRef = useRef(null);

  // The clicked element gets focus back on close (Safari does not focus buttons on click).
  const openDiscordModal = useCallback((event) => {
    discordTriggerRef.current = event?.currentTarget ?? null;
    setIsDiscordModalOpen(true);
  }, []);

  const closeDiscordModal = useCallback(() => setIsDiscordModalOpen(false), []);

  const platformProps = {
    platforms: site.platforms,
    isReady,
    youtubeStats,
    discordStatus,
    onDiscordOpen: openDiscordModal,
  };

  return (
    <>
      <Background />
      <div className="page home-page">
        {/* Only one layout is in the page, so nothing is announced or focusable twice. */}
        {!isDesktop && <Header brandName={site.brandName} />}
        <main className="home-page__main">
          {isDesktop ? (
            <BentoGrid
              brandName={site.brandName}
              bio={site.bio}
              latestVideo={latestVideo}
              {...platformProps}
            />
          ) : (
            <LinkList {...platformProps} />
          )}
        </main>
        <Footer brandName={site.brandName} />
      </div>
      {isDiscordModalOpen && discordStatus === DISCORD_STATUS.open && (
        <DiscordModal
          brandName={site.brandName}
          onClose={closeDiscordModal}
          returnFocusRef={discordTriggerRef}
        />
      )}
    </>
  );
}
