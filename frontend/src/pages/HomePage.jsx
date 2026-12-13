import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { site } from '../config/site.js';
import { DISCORD_STATUS } from '../config/discord.js';
import { DESKTOP_MEDIA_QUERY } from '../config/layout.js';
import { SKELETON_MIN_MS } from '../config/timing.js';
import { useDiscordStatus } from '../hooks/useDiscordStatus.js';
import { useLatestVideo } from '../hooks/useLatestVideo.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { useMinimumDelay } from '../hooks/useMinimumDelay.js';
import { usePageFocus } from '../hooks/usePageFocus.js';
import { useTermsAcceptance } from '../hooks/useTermsAcceptance.js';
import { useYouTubeStats } from '../hooks/useYouTubeStats.js';
import Background from '../components/background/Background.jsx';
import Header from '../components/header/Header.jsx';
import BentoGrid from '../components/bento-grid/BentoGrid.jsx';
import LinkList from '../components/link-list/LinkList.jsx';
import Footer from '../components/footer/Footer.jsx';
import DiscordModal from '../components/discord-modal/DiscordModal.jsx';
import TermsNotice from '../components/terms-notice/TermsNotice.jsx';
import './HomePage.css';

export default function HomePage() {
  // Nothing is requested from the YouTube API routes until the visitor agrees to the Terms.
  const terms = useTermsAcceptance();
  // Fetched once here so the mobile list and the desktop grid share one poller.
  const youtubeStats = useYouTubeStats(terms.isAccepted);
  const discordStatus = useDiscordStatus();
  const isReady = useMinimumDelay(SKELETON_MIN_MS); // here, so resizing never replays the skeletons
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);
  const latestVideo = useLatestVideo(isDesktop && terms.isAccepted);
  const [isDiscordModalOpen, setIsDiscordModalOpen] = useState(false);
  const discordTriggerRef = useRef(null);
  const youtubeLinkRef = useRef(null); // focus lands here after the agreement notice closes
  const headingRef = usePageFocus(); // the brand name, after navigating back from another page
  const [noticeHeight, setNoticeHeight] = useState(0);
  const isNoticeOpen = !terms.isAccepted && !terms.isDismissed;

  // The clicked element gets focus back on close (Safari does not focus buttons on click).
  const openDiscordModal = useCallback((event) => {
    discordTriggerRef.current = event?.currentTarget ?? null;
    setIsDiscordModalOpen(true);
  }, []);

  const closeDiscordModal = useCallback(() => setIsDiscordModalOpen(false), []);

  const { accept, dismiss } = terms;
  const handleAgree = useCallback(() => {
    accept();
    youtubeLinkRef.current?.focus();
  }, [accept]);
  const handleNotNow = useCallback(() => {
    dismiss();
    youtubeLinkRef.current?.focus();
  }, [dismiss]);

  const platformProps = {
    platforms: site.platforms,
    isReady,
    youtubeStats,
    discordStatus,
    onDiscordOpen: openDiscordModal,
    youtubeLinkRef,
  };

  // While the notice is open, the page reserves the space it covers, so nothing stays hidden.
  // Set on <html>: the page padding uses it, and so does scroll-padding, so an element reached
  // with Tab is scrolled clear of the notice instead of under it.
  useLayoutEffect(() => {
    if (!noticeHeight) return undefined;
    const root = document.documentElement;
    root.style.setProperty('--notice-space', `calc(${noticeHeight}px + var(--notice-offset))`);
    return () => root.style.removeProperty('--notice-space');
  }, [noticeHeight]);

  return (
    <>
      <Background />
      <div className="page home-page">
        {/* Only one layout is in the page, so nothing is announced or focusable twice. */}
        {!isDesktop && <Header brandName={site.brandName} headingRef={headingRef} />}
        <main className="home-page__main">
          {/* Before the list or grid in the DOM, so keyboard and screen reader users meet it early. */}
          {isReady && (
            <TermsNotice
              isOpen={isNoticeOpen}
              onAgree={handleAgree}
              onNotNow={handleNotNow}
              onHeightChange={setNoticeHeight}
            />
          )}
          {isDesktop ? (
            <BentoGrid
              brandName={site.brandName}
              bio={site.bio}
              latestVideo={latestVideo}
              headingRef={headingRef}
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
          contactEmail={site.contactEmail}
          onClose={closeDiscordModal}
          returnFocusRef={discordTriggerRef}
        />
      )}
    </>
  );
}
