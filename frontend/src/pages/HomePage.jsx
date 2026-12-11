import { useCallback, useRef, useState } from 'react';
import { site } from '../config/site.js';
import { DISCORD_STATUS } from '../config/discord.js';
import { useDiscordStatus } from '../hooks/useDiscordStatus.js';
import { useYouTubeStats } from '../hooks/useYouTubeStats.js';
import Background from '../components/background/Background.jsx';
import Header from '../components/header/Header.jsx';
import LinkList from '../components/link-list/LinkList.jsx';
import Footer from '../components/footer/Footer.jsx';
import DiscordModal from '../components/discord-modal/DiscordModal.jsx';
import './HomePage.css';

export default function HomePage() {
  // Fetched once here so the mobile list and the desktop carousel share one poller.
  const youtubeStats = useYouTubeStats(site.fallbackSubscribers);
  const discordStatus = useDiscordStatus();
  const [isDiscordModalOpen, setIsDiscordModalOpen] = useState(false);
  const discordTriggerRef = useRef(null);

  // The clicked element gets focus back on close (Safari does not focus buttons on click).
  const openDiscordModal = useCallback((event) => {
    discordTriggerRef.current = event?.currentTarget ?? null;
    setIsDiscordModalOpen(true);
  }, []);

  const closeDiscordModal = useCallback(() => setIsDiscordModalOpen(false), []);

  return (
    <>
      <Background />
      <div className="page home-page">
        <Header brandName={site.brandName} />
        <main className="home-page__main">
          <LinkList
            platforms={site.platforms}
            youtubeStats={youtubeStats}
            discordStatus={discordStatus}
            onDiscordOpen={openDiscordModal}
          />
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
