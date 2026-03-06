import { useState, useMemo, useEffect } from 'react';
import { DndContext } from '@dnd-kit/core';
import Header from './components/Header';
import VideoInspectionPanel from './components/VideoInspectionPanel';
import ItemPanel from './components/ItemPanel';
import Footer from './components/Footer';
import NotSureModal from './components/NotSureModal';
import TellUsMoreModal from './components/TellUsMoreModal';
import ShortcutsModal from './components/ShortcutsModal';
import { listDroppableId } from './components/DraggableItem';
import { searchQuickOptions } from './data/mockItems';
import { parseVideoCSV } from './data/parseVideoCSV';
import './App.css';

const CSV_URL = '/Video Inspection Videos csv.csv';

/** Build default added/removed lists for a video from its CSV inCartList (so items correspond to the video). */
function getDefaultVideoItemsForIndex(videoIndex, videos) {
  const video = videos[videoIndex];
  const added = [];
  const removed = [];
  if (video?.inCartList?.trim()) {
    const raw = video.inCartList.trim();
    const isRemoved = raw.startsWith('- ');
    const name = isRemoved ? raw.slice(2).trim() : raw;
    const id = `csv-${videoIndex}-${name.slice(0, 30).replace(/\s+/g, '-')}`;
    const item = { id, name, imageUrl: null, quantity: 1 };
    if (isRemoved) removed.push(item);
    else added.push(item);
  }
  return { added, removed };
}

export default function App() {
  const [itemsByVideo, setItemsByVideo] = useState({});
  const [videoQueueFilter, setVideoQueueFilter] = useState('open');
  const [searchAdded, setSearchAdded] = useState('');
  const [searchRemoved, setSearchRemoved] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [tellUsMoreModalOpen, setTellUsMoreModalOpen] = useState(false);
  const [shortcutsModalOpen, setShortcutsModalOpen] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null);
  const [activeDragId, setActiveDragId] = useState(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [videoData, setVideoData] = useState({ videos: [], productNames: [] });

  const videos = videoData.videos;
  const csvProductNames = videoData.productNames;

  useEffect(() => {
    const load = (url) =>
      fetch(url).then((r) => {
        if (!r.ok) throw new Error('Not found');
        return r.text();
      });
    load(CSV_URL)
      .catch(() => load('/video-inspection-videos.csv'))
      .then((text) => {
        const parsed = parseVideoCSV(text);
        setVideoData({ videos: parsed.videos, productNames: parsed.productNames });
      })
      .catch(() => setVideoData({ videos: [], productNames: [] }));
  }, []);

  const videoQueueTime = 59;
  const currentVideo = videos[currentVideoIndex];
  const currentVideoUrl = currentVideo?.url ?? null;

  const currentItems = useMemo(() => {
    const stored = itemsByVideo[currentVideoIndex];
    if (stored) return { added: stored.added, removed: stored.removed };
    return getDefaultVideoItemsForIndex(currentVideoIndex, videos);
  }, [itemsByVideo, currentVideoIndex, videos]);

  const itemsAdded = currentItems.added;
  const itemsRemoved = currentItems.removed;

  const setCurrentVideoItems = (updater) => {
    setItemsByVideo((prev) => {
      const cur = prev[currentVideoIndex] ?? getDefaultVideoItemsForIndex(currentVideoIndex, videos);
      const next = updater(cur);
      return { ...prev, [currentVideoIndex]: { added: next.added, removed: next.removed } };
    });
  };

  const allSearchableProductNames = useMemo(() => {
    const stripLeadingDash = (name) => (typeof name === 'string' ? name.replace(/^\-\s*/, '').trim() : name);
    const fromCsv = csvProductNames.map(stripLeadingDash).filter(Boolean);
    return [...new Set(fromCsv)].sort();
  }, [csvProductNames]);

  useEffect(() => {
    if (submitMessage !== 'Inspection submitted successfully.') return;
    const id = setTimeout(() => setSubmitMessage(null), 5_000);
    return () => clearTimeout(id);
  }, [submitMessage]);

  const handleAddedQuantityChange = (id, quantity) => {
    setCurrentVideoItems((cur) => ({
      ...cur,
      added: cur.added.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      ),
    }));
  };

  const handleRemovedQuantityChange = (id, quantity) => {
    setCurrentVideoItems((cur) => ({
      ...cur,
      removed: cur.removed.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      ),
    }));
  };

  const handleNotSureClick = () => setModalOpen(true);
  const handleNothingHappenedClick = () => setTellUsMoreModalOpen(true);
  const handleTechIssuesClick = () => advanceToNextVideoAndNotify();
  const handleAddItemAdded = (item) => {
    setCurrentVideoItems((cur) => {
      if (cur.added.length > 0 && cur.added[0].id === item.id) return cur;
      return { ...cur, added: [item, ...cur.added] };
    });
    setSearchAdded('');
  };

  const handleAddItemRemoved = (item) => {
    setCurrentVideoItems((cur) => {
      if (cur.removed.length > 0 && cur.removed[0].id === item.id) return cur;
      return { ...cur, removed: [item, ...cur.removed] };
    });
    setSearchRemoved('');
  };

  const handleRemoveFromAdded = (id) => {
    setCurrentVideoItems((cur) => ({ ...cur, added: cur.added.filter((item) => item.id !== id) }));
  };

  const handleRemoveFromRemoved = (id) => {
    setCurrentVideoItems((cur) => ({ ...cur, removed: cur.removed.filter((item) => item.id !== id) }));
  };

  const advanceToNextVideoAndNotify = () => {
    if (videos.length > 0 && currentVideoIndex >= videos.length) {
      setSubmitMessage('All inspections submitted.');
      return;
    }
    setCurrentVideoIndex((i) => i + 1);
    setSearchAdded('');
    setSearchRemoved('');
    setSubmitMessage(
      currentVideoIndex >= videos.length - 1 ? 'All inspections submitted.' : 'Inspection submitted successfully.'
    );
  };

  const handleModalSubmit = () => {
    setModalOpen(false);
    advanceToNextVideoAndNotify();
  };

  const handleTellUsMoreSubmit = () => {
    setTellUsMoreModalOpen(false);
    advanceToNextVideoAndNotify();
  };

  const handleFooterCancel = () => {
    setSubmitMessage(null);
  };

  const allVideosComplete = videos.length > 0 && currentVideoIndex >= videos.length;

  const handleFooterSubmit = () => {
    advanceToNextVideoAndNotify();
  };

  const goToVideo = (index) => {
    const next = Math.max(0, Math.min(index, videos.length));
    setCurrentVideoIndex(next);
    setSearchAdded('');
    setSearchRemoved('');
  };

  function handleDragEnd(ev) {
    const { active, over } = ev;
    setActiveDragId(null);
    if (!over) return;

    const activeData = active.data.current;
    if (!activeData) return;

    const { item, listId: fromListId, index: fromIndex } = activeData;
    let toListId;
    let toIndex;

    if (over.id === listDroppableId('added') || over.id === listDroppableId('removed')) {
      toListId = over.id === listDroppableId('added') ? 'added' : 'removed';
      toIndex = toListId === 'added' ? itemsAdded.length : itemsRemoved.length;
    } else if (String(over.id).startsWith('drop-')) {
      const overData = over.data.current;
      if (!overData) return;
      toListId = overData.listId;
      toIndex = overData.index;
    } else {
      return;
    }

    if (fromListId === toListId && fromIndex === toIndex) return;

    const fromList = fromListId === 'added' ? itemsAdded : itemsRemoved;
    const toList = toListId === 'added' ? itemsAdded : itemsRemoved;
    const fromIndexClamped = Math.max(0, Math.min(fromIndex, fromList.length - 1));
    const movedItem = fromList[fromIndexClamped];
    if (!movedItem) return;

    if (fromListId === toListId) {
      const list = [...fromList];
      list.splice(fromIndexClamped, 1);
      const insertAt = fromIndexClamped < toIndex ? toIndex - 1 : toIndex;
      list.splice(Math.max(0, Math.min(insertAt, list.length)), 0, movedItem);
      setCurrentVideoItems((cur) =>
        fromListId === 'added' ? { ...cur, added: list } : { ...cur, removed: list }
      );
    } else {
      const newFrom = fromList.filter((_, i) => i !== fromIndexClamped);
      const toListCopy = [...toList];
      toListCopy.splice(Math.min(toIndex, toListCopy.length), 0, movedItem);
      setCurrentVideoItems((cur) => ({
        added: fromListId === 'added' ? newFrom : toListCopy,
        removed: fromListId === 'removed' ? newFrom : toListCopy,
      }));
    }
  }

  return (
    <>
      <Header />
      <main className="main">
        <VideoInspectionPanel
          videoUrl={currentVideoUrl}
          allVideosComplete={allVideosComplete}
          videoCount={videos.length}
          currentVideoIndex={currentVideoIndex}
          onPrevious={() => goToVideo(currentVideoIndex - 1)}
          onNext={() => goToVideo(currentVideoIndex + 1)}
          onNothingHappenedClick={handleNothingHappenedClick}
          onNotSureClick={handleNotSureClick}
          onTechIssuesClick={handleTechIssuesClick}
          nothingHappenedDisabled={itemsAdded.length > 0 || itemsRemoved.length > 0}
        />
        <div className="right-column">
          <div className="queue-bar">
            <span className="queue-label">Video Queue:</span>
            <span className="queue-time">{videoQueueTime} sec</span>
            <div className="queue-bar-right">
              <div className="queue-switch" role="switch" aria-checked={videoQueueFilter === 'open'} aria-label="Video queue open or closed">
                <button
                  type="button"
                  className={`queue-switch-option ${videoQueueFilter === 'open' ? 'queue-switch-active' : ''}`}
                  onClick={() => setVideoQueueFilter('open')}
                >
                  Open
                </button>
                <button
                  type="button"
                  className={`queue-switch-option ${videoQueueFilter === 'closed' ? 'queue-switch-active' : ''}`}
                  onClick={() => setVideoQueueFilter('closed')}
                >
                  Closed
                </button>
              </div>
              <button
                type="button"
                className="shortcuts-btn"
                onClick={() => setShortcutsModalOpen(true)}
              >
                Shortcuts
              </button>
            </div>
          </div>
          <DndContext
            onDragStart={({ active }) => setActiveDragId(active.id)}
            onDragEnd={handleDragEnd}
          >
            <div className="panels-wrap">
              <ItemPanel
                listId="added"
                title="Items added"
                items={itemsAdded}
                searchValue={searchAdded}
                onSearchChange={setSearchAdded}
                onQuantityChange={handleAddedQuantityChange}
                onNotSureClick={handleNotSureClick}
                onNothingHappenedClick={handleNothingHappenedClick}
                onAddItem={handleAddItemAdded}
                onRemove={handleRemoveFromAdded}
                activeDragId={activeDragId}
                searchableProductNames={allSearchableProductNames}
                searchQuickOptions={searchQuickOptions}
              />
              <ItemPanel
                listId="removed"
                title="Items removed"
                items={itemsRemoved}
                searchValue={searchRemoved}
                onSearchChange={setSearchRemoved}
                onQuantityChange={handleRemovedQuantityChange}
                onAddItem={handleAddItemRemoved}
                onRemove={handleRemoveFromRemoved}
                onNothingHappenedClick={handleNothingHappenedClick}
                activeDragId={activeDragId}
                searchableProductNames={allSearchableProductNames}
                searchQuickOptions={searchQuickOptions}
              />
            </div>
          </DndContext>
        </div>
      </main>
      <Footer onCancel={handleFooterCancel} onSubmit={handleFooterSubmit} />
      {submitMessage && (
        <div className="toast" role="status">
          {submitMessage}
        </div>
      )}
      <NotSureModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleModalSubmit}
      />
      <TellUsMoreModal
        isOpen={tellUsMoreModalOpen}
        onClose={() => setTellUsMoreModalOpen(false)}
        onSubmit={handleTellUsMoreSubmit}
      />
      <ShortcutsModal
        isOpen={shortcutsModalOpen}
        onClose={() => setShortcutsModalOpen(false)}
      />
    </>
  );
}
