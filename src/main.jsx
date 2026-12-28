  import React, { useMemo, useState } from "react";
  import { createRoot } from "react-dom/client";
  import { supabase } from "./lib/supabase";
  import PrivacyPage from "./PrivacyPage";
  import {
    ArrowRight,
    ArrowLeft,
    Camera,
    Check,
    ChevronRight,
    Clock3,
    Heart,
    ImagePlus,
    LockKeyhole,
    Music2,
    Pencil,
    Plus,
    Sparkles,
    Trash2,
    X,
  } from "lucide-react";
  import "./styles.css";

  /* =========================================================
    RELATIONSHIPS
    ========================================================= */

  const RELATIONSHIPS = [
    {
      id: "couple",
      emoji: "♡",
      title: "Partner",
      subtitle: "Romantic, intimate & sentimental",
    },
    {
      id: "bestfriend",
      emoji: "✦",
      title: "Best friend",
      subtitle: "Chaotic, nostalgic & ridiculously personal",
    },
    {
      id: "friend",
      emoji: "☻",
      title: "Friend",
      subtitle: "Fun, warm & effortless",
    },
    {
      id: "crush",
      emoji: "♡",
      title: "Someone I like",
      subtitle: "Cute, subtle & a little mysterious",
    },
    {
      id: "family",
      emoji: "⌂",
      title: "Family",
      subtitle: "Warm, nostalgic & heartfelt",
    },
    {
      id: "rakshabandhan",
      emoji: "✿",
      title: "Raksha Bandhan",
      subtitle: "A virtual gift between brother & sister",
    },
  ];

  /* =========================================================
    RELATIONSHIP COPY
    ========================================================= */

  const COPY = {
    couple: {
      theme: "couple",

      hero: "For the person I choose, again and again.",

      intro:
        "I could have bought you something. Instead, I made you a tiny corner of the internet that belongs to us.",

      noteTitle: "Things I don't say enough",

      timeline: "Our story",

      timelineHeading:
        "All the little moments that became us.",

      photos: "Our little world",

      photosHeading:
        "Proof that these moments actually happened.",

      song: "Our song",

      songDescription:
        "Put this on. It reminds me of us.",

      final: "One last thing, my love…",

      finalPrompt:
        "What's something about your relationship that you'll never stop being grateful for?",

      secret:
        "No matter how much time passes, I hope there is always a little part of you that remembers how much you mean to me.",

      doodles: ["♡", "♥", "✦", "∞", "xoxo"],
    },

    bestfriend: {
      theme: "bestfriend",

      hero: "For the person who knows far too much.",

      intro:
        "A completely unnecessary website dedicated to one of the most important people in my life.",

      noteTitle: "Things we probably shouldn't put online",

      timeline: "Our questionable history",

      timelineHeading:
        "Somehow, we've survived all of this.",

      photos: "Evidence",

      photosHeading:
        "Photographic evidence of our terrible decisions.",

      song: "The song that feels like us",

      songDescription:
        "If this song doesn't make sense to you, we're probably not best friends.",

      final: "Okay, one serious thing…",

      finalPrompt:
        "What's something about them that makes you think, 'I'm genuinely lucky to have this person'?",

      secret:
        "Behind all the jokes, arguments and absolute nonsense, I genuinely wouldn't want to do life without you.",

      doodles: ["✦", "☻", "★", "😂", "↗"],
    },

    friend: {
      theme: "friend",

      hero: "For one of my favourite humans.",

      intro:
        "A little collection of memories, stupid moments and reasons I'm glad our paths crossed.",

      noteTitle: "A little note",

      timeline: "Little memories",

      timelineHeading:
        "The moments worth keeping.",

      photos: "Good times",

      photosHeading:
        "A few moments that deserve more than a camera roll.",

      song: "A song for you",

      songDescription:
        "Because every friendship needs a soundtrack.",

      final: "One last note…",

      finalPrompt:
        "What's one thing about this friendship you hope never changes?",

      secret:
        "Some people make life noticeably better simply by being around. You're one of those people.",

      doodles: ["✦", "☻", "★", "♡", ":)"],
    },

    crush: {
      theme: "crush",

      hero: "For someone a little bit special.",

      intro:
        "I could have just sent you a message. Obviously, I decided to make an entire website instead.",

      noteTitle: "Things I probably wouldn't say out loud",

      timeline: "How we got here",

      timelineHeading:
        "A few moments I've quietly remembered.",

      photos: "A few favourites",

      photosHeading:
        "Some moments I happen to like more than I should.",

      song: "This one reminds me of you",

      songDescription:
        "I'll let you decide why I picked this one.",

      final: "Something I've never said…",

      finalPrompt:
        "What's one little thing about them that you secretly adore?",

      secret:
        "Maybe you already know. Maybe you don't. Either way, I'm really glad I met you.",

      doodles: ["♡", "…", "✦", "x", "↗"],
    },

    family: {
      theme: "family",

      hero: "For someone who feels like home.",

      intro:
        "A small collection of memories and things I probably don't say often enough.",

      noteTitle: "Things I should say more often",

      timeline: "Our little history",

      timelineHeading:
        "The years, days and little moments I'll always remember.",

      photos: "The good old days",

      photosHeading:
        "A few pieces of our story.",

      song: "A song that reminds me of us",

      songDescription:
        "For all the memories attached to this one.",

      final: "One thing I should say more often…",

      finalPrompt:
        "What's something about them that you'll always be grateful for?",

      secret:
        "Whatever changes, wherever life takes us, you'll always have a very special place in my life.",

      doodles: ["♡", "✦", "⌂", "★", "∞"],
    },

    rakshabandhan: {
      theme: "rakshabandhan",

      hero: "For my forever teammate and favourite sibling.",

      intro:
        "A little virtual gift for the bond that has survived every argument, every secret and every stage of growing up.",

      noteTitle: "Things I should say more often",

      timeline: "Our sibling story",

      timelineHeading:
        "The little moments that made us who we are.",

      photos: "Our memories",

      photosHeading:
        "Proof that the best memories are better when shared.",

      song: "Our sibling anthem",

      songDescription:
        "Add the song that always brings back a memory of us.",

      final: "One promise for my sibling…",

      finalPrompt:
        "What's one thing about your brother or sister you'll always be grateful for?",

      secret:
        "No matter how much we grow or where life takes us, you will always have me in your corner.",

      doodles: ["✿", "∞", "♡", "★", "rakhi"],
    },
  };

  /* =========================================================
    THEMES
    ========================================================= */

  const THEMES = {
    couple: {
      primary: "#713f49",
      secondary: "#bd7f87",
      accent: "#e9c5c7",
      background: "#f7eee9",
      paper: "#fffaf7",
    },

    bestfriend: {
      primary: "#4d596b",
      secondary: "#8292a8",
      accent: "#d9e1eb",
      background: "#eef2f5",
      paper: "#fbfcfd",
    },

    friend: {
      primary: "#7b624c",
      secondary: "#b39470",
      accent: "#eadbc7",
      background: "#f5f0e8",
      paper: "#fffdf9",
    },

    crush: {
      primary: "#79516d",
      secondary: "#b985a8",
      accent: "#ead4e3",
      background: "#f7eef5",
      paper: "#fffaff",
    },

    family: {
      primary: "#526c61",
      secondary: "#829c8e",
      accent: "#d7e3dc",
      background: "#eef4f0",
      paper: "#fbfdfb",
    },

    rakshabandhan: {
      primary: "#a34d2e",
      secondary: "#d48846",
      accent: "#f2d49b",
      background: "#fbf1df",
      paper: "#fffaf0",
    },
  };

  /* =========================================================
    DEFAULT DATA
    ========================================================= */

  const initial = {
    relationship: "bestfriend",

    recipient: "Your Person",

    sender: "Someone who cares",

    nickname: "",

    intro: "",

    final: "",

    prompt1: "",

    prompt2: "",

    songUrl: "",

    songName: "",

    events: [
      {
        date: "The beginning",

        title: "The day it all started",

        story:
          "Somehow, one ordinary day became the beginning of something I never expected.",
      },
    ],

    photos: [],
  };

  /* =========================================================
    URL ENCODING
    ========================================================= */

  function getGiftIdFromURL() {
  const path = window.location.pathname;

  const match = path.match(/^\/b\/([^/]+)$/);

  return match ? match[1] : null;
}

  /* =========================================================
    APP
    ========================================================= */

  function App() {
  const giftId = useMemo(
    () => getGiftIdFromURL(),
    []
  );

  const [mode, setMode] = useState(
    giftId ? "loading" : "create"
  );

  const [data, setData] = useState(initial);

  const [shareLink, setShareLink] = useState("");

  const [loadingGift, setLoadingGift] = useState(
    Boolean(giftId)
  );

  const [creatingGift, setCreatingGift] =
    useState(false);

    React.useEffect(() => {
    if (!giftId) return;

    const loadGift = async () => {
      try {
        const { data: gift, error } =
          await supabase.rpc("get_gift", {
            gift_id: giftId,
          });

        if (error) {
          throw error;
        }

        if (!gift) {
          throw new Error("Gift not found");
        }

        setData(gift);
        setMode("view");
      } catch (error) {
        console.error(
          "Failed to load gift:",
          error
        );

        setMode("error");
      } finally {
        setLoadingGift(false);
      }
    };

    loadGift();
  }, [giftId]);

    const [step, setStep] = useState(0);

    const relationship =
      data.relationship || "bestfriend";

    const copy =
      COPY[relationship] || COPY.bestfriend;

    const theme =
      THEMES[relationship] || THEMES.bestfriend;

    const update = (key, value) => {
      setData((current) => ({
        ...current,
        [key]: value,
      }));
    };

      const createGift = async () => {
    if (creatingGift) return;

    setCreatingGift(true);

    try {
      // The ID is made here because visitors can add gifts
      // but can't read the gifts table back.
      const newGiftId = crypto.randomUUID();

      const { error } = await supabase
        .from("gifts")
        .insert({
          id: newGiftId,
          gift_data: data,
        });

      if (error) {
        throw error;
      }

      const url =
        `${window.location.origin}/b/${newGiftId}`;

      setShareLink(url);
      setMode("share");
    } catch (error) {
      console.error(
        "Failed to create gift:",
        error
      );

      alert(
        "We couldn't create the gift. Please try again."
      );
    } finally {
      setCreatingGift(false);
    }
  };

    const addEvent = () => {
      update("events", [
        ...data.events,

        {
          date: "A date worth remembering",

          title: "Another little memory",

          story:
            "Tell them what happened and why it still makes you smile.",
        },
      ]);
    };

    const updateEvent = (index, key, value) => {
      const events = data.events.map((event, i) =>
        i === index
          ? {
              ...event,
              [key]: value,
            }
          : event
      );

      update("events", events);
    };

    const removeEvent = (index) => {
      update(
        "events",
        data.events.filter((_, i) => i !== index)
      );
    };

    const addPhoto = async (event) => {
  const files = Array.from(event.target.files || []);

  if (!files.length) return;

  try {
    const uploadedPhotos = [];

    for (const file of files) {
      const extension =
        file.name.split(".").pop()?.toLowerCase() || "jpg";

      const fileName = `${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("love-photos")
        .upload(fileName, file, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data: publicUrlData } =
        supabase.storage
          .from("love-photos")
          .getPublicUrl(fileName);

      uploadedPhotos.push({
        src: publicUrlData.publicUrl,
        caption: "",
      });
    }

    setData((current) => ({
      ...current,
      photos: [
        ...current.photos,
        ...uploadedPhotos,
      ],
    }));
  } catch (error) {
    console.error("Photo upload failed:", error);
    alert("Sorry, the photo couldn't be uploaded. Please try again.");
  }

  event.target.value = "";
};

    const updatePhoto = (index, value) => {
      update(
        "photos",
        data.photos.map((photo, i) =>
          i === index
            ? {
                ...photo,
                caption: value,
              }
            : photo
        )
      );
    };

    const removePhoto = (index) => {
      update(
        "photos",
        data.photos.filter((_, i) => i !== index)
      );
    };

    const steps = [
      {
        title: "Who is this for?",

        content: (
          <RelationshipStep
            data={data}
            update={update}
          />
        ),
      },

      {
        title: "Make it theirs",

        content: (
          <IdentityStep
            data={data}
            update={update}
            copy={copy}
            relationship={relationship}
          />
        ),
      },

      {
        title: "Your little story",

        content: (
          <TimelineStep
            data={data}
            updateEvent={updateEvent}
            removeEvent={removeEvent}
            addEvent={addEvent}
            copy={copy}
          />
        ),
      },

      {
        title: "Photographs",

        content: (
          <PhotoStep
            data={data}
            addPhoto={addPhoto}
            updatePhoto={updatePhoto}
            removePhoto={removePhoto}
            copy={copy}
          />
        ),
      },

      {
        title: "The soundtrack",

        content: (
          <SongStep
            data={data}
            update={update}
          />
        ),
      },

      {
        title: "The words that matter",

        content: (
          <WordsStep
            data={data}
            update={update}
            copy={copy}
          />
        ),
      },
    ];

    /* =========================================================
      SHARE SCREEN
      ========================================================= */

    if (mode === "loading") {
  return (
    <div className="app">
      <div className="card">
        <Sparkles size={32} />

        <h1>Opening your little gift...</h1>

        <p>
          Give us a second to unwrap it.
        </p>
      </div>
    </div>
  );
}

if (mode === "error") {
  return (
    <div className="app">
      <div className="card">
        <Heart size={32} />

        <h1>This little gift couldn't be found.</h1>

        <p>
          The link may be incorrect or the gift
          may no longer exist.
        </p>
      </div>
    </div>
  );
}
    
    
    
      if (mode === "share") {
  return (
    <SharePage
      data={data}
      shareLink={shareLink}
      setMode={setMode}
    />
  );
}

    /* =========================================================
      RECIPIENT VIEW
      ========================================================= */

    if (mode === "view") {
      return (
        <Gift
          data={data}
          setMode={setMode}
        />
      );
    }

    /* =========================================================
      CREATOR
      ========================================================= */

    return (
      <div
        className="app"
        style={{
          "--theme-primary": theme.primary,

          "--theme-secondary":
            theme.secondary,

          "--theme-accent":
            theme.accent,

          "--theme-background":
            theme.background,

          "--theme-paper":
            theme.paper,
        }}
      >
        <div className="grain" />

        <Header
          setMode={setMode}
        />

        <main className="creator">

          <section className="creator-intro">

            <span className="eyebrow">
              <Sparkles size={14} />

              A tiny digital gift
            </span>

            <h1>
              Make something they'll
              <br />
              <em>keep thinking about.</em>
            </h1>

            <p>
              Not another generic greeting
              card. Build a little world from
              your memories, photographs,
              songs and words.
            </p>

          </section>

          <div className="progress">
            {steps.map((stepItem, index) => (
              <div
                key={stepItem.title}
                className={`progress-dot ${
                  index <= step
                    ? "active"
                    : ""
                }`}
              />
            ))}
          </div>

          <section className="builder-card">

            <div className="builder-heading">

              <span className="step-count">
                0{step + 1} / 0{steps.length}
              </span>

              <h2>
                {steps[step].title}
              </h2>

            </div>

            {steps[step].content}

            <div className="builder-actions">

              <button
                className="button secondary"
                disabled={step === 0}
                onClick={() =>
                  setStep((current) =>
                    current - 1
                  )
                }
              >
                <ArrowLeft size={17} />

                Back
              </button>

              {step <
              steps.length - 1 ? (
                <button
                  className="button primary"
                  onClick={() =>
                    setStep((current) =>
                      current + 1
                    )
                  }
                >
                  Continue

                  <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  className="button primary"
                  onClick={createGift}
                >
                  Create their link

                  <Sparkles size={17} />
                </button>
              )}

            </div>

          </section>

          <div className="creator-note">

            <Pencil size={16} />

            <span>
              Take your time. The little
              details are what make it feel
              like <em>you</em>.
            </span>

          </div>

          <div className="creator-liora">

            <span>
              Powered by
            </span>

            <strong>
              LIORA
            </strong>

            <small>
              Digital experiences made with
              love.
            </small>

            <a className="privacy-link" href="/privacy">
              Privacy &amp; deleting a gift
            </a>

          </div>

        </main>
      </div>
    );
  }

  /* =========================================================
    HEADER
    ========================================================= */

  function Header({ setMode }) {
    return (
      <header className="header">

        <div className="brand">

          <span className="brand-mark">
            ♡
          </span>

          No More Distance🫂❤️

        </div>

        <button
          className="ghost-button"
          onClick={() =>
            setMode("view")
          }
        >
          Preview

          <ChevronRight size={16} />
        </button>

      </header>
    );
  }

  /* =========================================================
    RELATIONSHIP STEP
    ========================================================= */

  function RelationshipStep({
    data,
    update,
  }) {
    return (
      <div className="relationship-grid">

        {RELATIONSHIPS.map(
          (relationship) => (
            <button
              key={relationship.id}
              className={`relationship relationship-${relationship.id} ${
                data.relationship ===
                relationship.id
                  ? "selected"
                  : ""
              }`}
              onClick={() =>
                update(
                  "relationship",
                  relationship.id
                )
              }
            >

              {relationship.id === "rakshabandhan" && (
                <span className="rakhi-mark" aria-hidden="true">
                  <span className="rakhi-thread" />
                  <span className="rakhi-bead" />
                  <span className="rakhi-thread" />
                </span>
              )}

              <span className="relationship-icon">
                {relationship.emoji}
              </span>

              <strong>
                {relationship.title}
              </strong>

              <small>
                {relationship.subtitle}
              </small>

              {data.relationship ===
                relationship.id && (
                <span className="selected-check">
                  <Check size={13} />
                </span>
              )}

            </button>
          )
        )}

      </div>
    );
  }

  /* =========================================================
    IDENTITY
    ========================================================= */

  function IdentityStep({
    data,
    update,
    copy,
    relationship,
  }) {
    const isRakshaBandhan = relationship === "rakshabandhan";

    return (
      <div className="form-grid">

        <div className="field full">

          <label>
            {isRakshaBandhan ? "Your sibling's name" : "Their name"}
          </label>

          <input
            value={data.recipient}
            onChange={(event) =>
              update(
                "recipient",
                event.target.value
              )
            }
            placeholder={isRakshaBandhan ? "e.g. Arjun" : "e.g. Ananya"}
          />

        </div>

        <div className="field">

          <label>
            Your name
          </label>

          <input
            value={data.sender}
            onChange={(event) =>
              update(
                "sender",
                event.target.value
              )
            }
            placeholder="e.g. Dev"
          />

        </div>

        <div className="field">

          <label>
            {isRakshaBandhan
              ? "What do you call your sibling?"
              : "What do you call them?"}
          </label>

          <input
            value={data.nickname}
            onChange={(event) =>
              update(
                "nickname",
                event.target.value
              )
            }
            placeholder={
              isRakshaBandhan
                ? "e.g. bhai, didi, partner-in-crime..."
                : "e.g. idiot, sunshine..."
            }
          />

        </div>

        <div className="field full">

          <label>
            {isRakshaBandhan ? "Your rakhi note" : "Opening note"}
          </label>

          <textarea
            value={data.intro}
            onChange={(event) =>
              update(
                "intro",
                event.target.value
              )
            }
            placeholder={copy.intro}
          />

          <span className="hint">
            {isRakshaBandhan
              ? "Add a message that feels like the two of you."
              : "Write it exactly how you would say it."}
          </span>

        </div>

        <div className="prompt-box full">

          <Sparkles size={17} />

          <div>

            <strong>
              Make it personal
            </strong>

            <p>
              {copy.finalPrompt}
            </p>

          </div>

        </div>

        <div className="field full">

          <textarea
            value={data.prompt1}
            onChange={(event) =>
              update(
                "prompt1",
                event.target.value
              )
            }
            placeholder="Write a real memory, not a perfect sentence..."
          />

        </div>

        <div className="prompt-box full">

          <Heart size={17} />

          <div>

            <strong>
              One tiny thing
            </strong>

            <p>
              What's a tiny detail
              only you would notice?
            </p>

          </div>

        </div>

        <div className="field full">

          <textarea
            value={data.prompt2}
            onChange={(event) =>
              update(
                "prompt2",
                event.target.value
              )
            }
            placeholder="The little detail only you would notice..."
          />

        </div>

      </div>
    );
  }

  /* =========================================================
    TIMELINE
    ========================================================= */

  function TimelineStep({
    data,
    updateEvent,
    removeEvent,
    addEvent,
    copy,
  }) {
    return (
      <div>

        <div className="section-help">

          <Clock3 size={18} />

          <p>
            Add the moments that made
            your relationship what it is.

            <strong>
              {" "}
              {copy.timeline}
            </strong>{" "}
            will become an interactive
            timeline.
          </p>

        </div>

        <div className="timeline-editor">

          {data.events.map(
            (event, index) => (
              <div
                className="event-editor"
                key={index}
              >

                <div className="event-number">
                  {String(index + 1).padStart(
                    2,
                    "0"
                  )}
                </div>

                <div className="event-fields">

                  <input
                    value={event.date}
                    onChange={(e) =>
                      updateEvent(
                        index,
                        "date",
                        e.target.value
                      )
                    }
                  />

                  <input
                    value={event.title}
                    onChange={(e) =>
                      updateEvent(
                        index,
                        "title",
                        e.target.value
                      )
                    }
                    className="event-title-input"
                  />

                  <textarea
                    value={event.story}
                    onChange={(e) =>
                      updateEvent(
                        index,
                        "story",
                        e.target.value
                      )
                    }
                  />

                </div>

                {data.events.length >
                  1 && (
                  <button
                    className="icon-button"
                    onClick={() =>
                      removeEvent(index)
                    }
                  >
                    <Trash2 size={15} />
                  </button>
                )}

              </div>
            )
          )}

        </div>

        <button
          className="add-button"
          onClick={addEvent}
        >
          <Plus size={17} />

          Add another memory
        </button>

      </div>
    );
  }

  /* =========================================================
    PHOTOS
    ========================================================= */

  function PhotoStep({
    data,
    addPhoto,
    updatePhoto,
    removePhoto,
    copy,
  }) {
    return (
      <div>

        <div className="section-help">

          <Camera size={18} />

          <p>
            Don't just upload photos.
            Give each one a little story.

            <strong>
              {" "}
              {copy.photos}
            </strong>{" "}
            will feel like a scrapbook
            they can explore.
          </p>

        </div>

        <label className="upload-zone">

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={addPhoto}
          />

          <ImagePlus size={28} />

          <strong>
            Add your photographs
          </strong>

          <span>
            JPG, PNG or WEBP, up to 10 MB each
          </span>

        </label>

        <p className="photo-notice">
          Photos upload as soon as you choose them, and anyone
          with the gift link can see them.{" "}
          <a href="/privacy" target="_blank" rel="noreferrer">
            Privacy
          </a>
        </p>

        {data.photos.length > 0 && (
          <div className="photo-editor">

            {data.photos.map(
              (photo, index) => (
                <div
                  className="photo-item"
                  key={index}
                >

                  <div className="photo-preview-wrapper">

                    <img
                      src={photo.src}
                      alt=""
                    />

                    <button
                      className="photo-delete"
                      onClick={() =>
                        removePhoto(index)
                      }
                    >
                      <X size={14} />
                    </button>

                  </div>

                  <input
                    value={photo.caption}
                    onChange={(event) =>
                      updatePhoto(
                        index,
                        event.target.value
                      )
                    }
                    placeholder="What makes this photo special?"
                  />

                </div>
              )
            )}

          </div>
        )}

      </div>
    );
  }

  /* =========================================================
    SONG
    ========================================================= */

  function SongStep({
    data,
    update,
  }) {
    return (
      <div className="song-builder">

        <div className="vinyl">

          <Music2 size={32} />

        </div>

        <div className="song-copy">

          <span className="eyebrow">
            THE SOUNDTRACK
          </span>

          <h3>
            Give them a song.
          </h3>

          <p>
            Paste a Spotify track link.
            It becomes part of their
            little world.
          </p>

          <div className="form-grid">

            <div className="field full">

              <label>
                Spotify track URL
              </label>

              <input
                value={data.songUrl}
                onChange={(event) =>
                  update(
                    "songUrl",
                    event.target.value
                  )
                }
                placeholder="https://open.spotify.com/track/..."
              />

            </div>

            <div className="field full">

              <label>
                What should the card call it?
              </label>

              <input
                value={data.songName}
                onChange={(event) =>
                  update(
                    "songName",
                    event.target.value
                  )
                }
                placeholder="Our song ♫"
              />

            </div>

          </div>

        </div>

      </div>
    );
  }

  /* =========================================================
    FINAL WORDS
    ========================================================= */

  function WordsStep({
    data,
    update,
    copy,
  }) {
    return (
      <div className="words-step">

        <div className="final-preview">

          <LockKeyhole size={20} />

          <span>
            {copy.final}
          </span>

        </div>

        <div className="field full">

          <label>
            Your final message
          </label>

          <textarea
            className="big-textarea"
            value={data.final}
            onChange={(event) =>
              update(
                "final",
                event.target.value
              )
            }
            placeholder="Say the thing you would normally be too embarrassed to say..."
          />

        </div>

        <div className="doodle-strip">

          {copy.doodles.map(
            (doodle, index) => (
              <span key={index}>
                {doodle}
              </span>
            )
          )}

        </div>

        <p className="center-note">
          This is the last thing they see.
          Don't make it perfect.
          Make it yours.
        </p>

      </div>
    );
  }

  /* =========================================================
    SHARE PAGE
    ========================================================= */

  function SharePage({
    data,
    shareLink,
    setMode,
  }) {
    const [copied, setCopied] =
      useState(false);

    const copyLink = async () => {
      await navigator.clipboard.writeText(
        shareLink
      );

      setCopied(true);

      setTimeout(
        () => setCopied(false),
        2000
      );
    };

    return (
      <div className="share-page">

        <div className="grain" />

        <div className="share-card">

          <div className="share-icon">
            ♡
          </div>

          <span className="eyebrow">

            <Sparkles size={14} />

            IT'S READY

          </span>

          <h1>

            Your little gift
            <br />

            <em>is ready.</em>

          </h1>

          <p>

            Your gift for{" "}
            <strong>
              {data.recipient}
            </strong>{" "}
            has been created.

            <br />

            Send this link to them.

          </p>

          <div className="share-link-box">

            <input
              value={shareLink}
              readOnly
              onFocus={(event) =>
                event.target.select()
              }
            />

            <button onClick={copyLink}>

              {copied
                ? "Copied!"
                : "Copy"}

            </button>

          </div>

          <div className="share-buttons">

            <a
              className="button primary"
              href={`https://wa.me/?text=${encodeURIComponent(
                `I made something for you ♡ ${shareLink}`
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Send on WhatsApp
            </a>

            <button
              className="button secondary"
              onClick={() =>
                window.location.href =
                  shareLink
              }
            >
              Open the gift
            </button>

          </div>

          <button
            className="edit-after-share"
            onClick={() =>
              setMode("create")
            }
          >
            ← Edit it
          </button>

          <div className="liora-brand">

            Made with love by{" "}

            <strong>
              LIORA
            </strong>

          </div>

        </div>

      </div>
    );
  }

  /* =========================================================
    GIFT
    ========================================================= */

  function Gift({
    data,
    setMode,
  }) {
    const relationship =
      data.relationship ||
      "bestfriend";

    const copy =
      COPY[relationship] ||
      COPY.bestfriend;

    const theme =
      THEMES[relationship] ||
      THEMES.bestfriend;

    const [opened, setOpened] =
      useState(false);

    const [secret, setSecret] =
      useState(false);

    const [selectedPhoto, setSelectedPhoto] =
      useState(null);

    const songHref =
      data.songUrl &&
      data.songUrl.startsWith("http")
        ? data.songUrl
        : null;

    return (
      <div
        className={`gift-page relationship-${relationship} ${
          opened ? "opened" : ""
        }`}
        style={{
          "--theme-primary":
            theme.primary,

          "--theme-secondary":
            theme.secondary,

          "--theme-accent":
            theme.accent,

          "--theme-background":
            theme.background,

          "--theme-paper":
            theme.paper,
        }}
      >

        <div className="grain" />

        <button
          className="back-creator"
          onClick={() =>
            setMode("create")
          }
        >
          <ArrowLeft size={16} />

          Edit gift
        </button>

        {!opened ? (
          <section className="opening">

            <div className="floating-doodle d1">
              {copy.doodles[0]}
            </div>

            <div className="floating-doodle d2">
              {copy.doodles[1]}
            </div>

            <div className="floating-doodle d3">
              {copy.doodles[2]}
            </div>

            <span className="eyebrow">

              <Sparkles size={14} />

              something made for you

            </span>

            <div className={`opening-relationship relationship-${relationship}`}>

              {relationship ===
                "couple" &&
                "♡ FOR MY PERSON"}

              {relationship ===
                "bestfriend" &&
                "✦ FOR MY FAVOURITE IDIOT"}

              {relationship ===
                "friend" &&
                "☻ FOR A VERY GOOD HUMAN"}

              {relationship ===
                "crush" &&
                "♡ FOR SOMEONE SPECIAL"}

              {relationship ===
                "family" &&
                "⌂ FOR SOMEONE WHO FEELS LIKE HOME"}

              {relationship ===
                "rakshabandhan" &&
                "✿ FOR MY BROTHER OR SISTER"}

            </div>

            <h1>

              {data.recipient},

              <br />

              <em>
                this is for you.
              </em>

            </h1>

            <p>
              {data.intro ||
                copy.intro}
            </p>

            <button
              className="open-envelope"
              onClick={() =>
                setOpened(true)
              }
            >

              <span className="envelope-icon">
                ✉
              </span>

              <strong>
                Open it
              </strong>

              <small>
                I made this especially
                for you
              </small>

            </button>

            <div className="made-by">

              made with questionable
              amounts of care by{" "}

              <strong>
                {data.sender}
              </strong>

            </div>

          </section>
        ) : (
          <div className="gift-content">

            {/* HERO */}

            <section className="gift-hero">

              <div className="relationship-badge">

                {relationship ===
                  "couple" &&
                  "♡ MADE WITH LOVE"}

                {relationship ===
                  "bestfriend" &&
                  "✦ OFFICIALLY BEST FRIEND MATERIAL"}

                {relationship ===
                  "friend" &&
                  "☻ A LITTLE SOMETHING FOR YOU"}

                {relationship ===
                  "crush" &&
                  "♡ DON'T READ TOO MUCH INTO THIS"}

                {relationship ===
                  "family" &&
                  "⌂ MADE FOR HOME"}

                {relationship ===
                  "rakshabandhan" &&
                  "✿ MADE FOR MY SIBLING"}

              </div>

              <span className="eyebrow">

                FOR{" "}

                {data.nickname
                  ? data.nickname.toUpperCase()
                  : data.recipient.toUpperCase()}

              </span>

              <h1>
                {copy.hero}
              </h1>

              <p>
                {data.intro ||
                  copy.intro}
              </p>

              <div className="relationship-doodles">

                {copy.doodles.map(
                  (doodle, index) => (
                    <span
                      key={index}
                    >
                      {doodle}
                    </span>
                  )
                )}

              </div>

            </section>

            {/* NOTE */}

            <section className="gift-section letter">

              <div className="section-label">
                01 — {copy.noteTitle}
              </div>

              <div className="paper">

                <p className="handwritten">

                  {data.prompt1 ||
                    "There are so many things I could say, but somehow the little things are always my favourites."}

                </p>

                <p className="handwritten">

                  {data.prompt2 ||
                    "Thank you for being exactly who you are."}

                </p>

                <span className="signature">

                  {data.sender} ♡

                </span>

              </div>

            </section>

            {/* TIMELINE */}

            <section className="gift-section">

              <div className="section-label">

                02 — {copy.timeline}

              </div>

              <h2>
                {copy.timelineHeading}
              </h2>

              <div className="memory-timeline">

                {data.events.map(
                  (event, index) => (
                    <div
                      className="memory"
                      key={index}
                    >

                      <div className="memory-dot">
                        {index + 1}
                      </div>

                      <div>

                        <span>
                          {event.date}
                        </span>

                        <h3>
                          {event.title}
                        </h3>

                        <p>
                          {event.story}
                        </p>

                      </div>

                    </div>
                  )
                )}

              </div>

            </section>

            {/* PHOTOS */}

            {data.photos.length > 0 && (
              <section className="gift-section">

                <div className="section-label">

                  03 — {copy.photos}

                </div>

                <h2>
                  {copy.photosHeading}
                </h2>

                <div className="polaroid-grid">

                  {data.photos.map(
                    (photo, index) => (
                      <button
                        className={`polaroid p${
                          index % 4
                        }`}
                        key={index}
                        onClick={() =>
                          setSelectedPhoto(
                            photo
                          )
                        }
                      >

                        <img
                          src={photo.src}
                          alt=""
                        />

                        <span>
                          {photo.caption}
                        </span>

                      </button>
                    )
                  )}

                </div>

              </section>
            )}

            {/* SONG */}

            <section className="gift-section song-section">

              <div className="section-label">

                04 — {copy.song}

              </div>

              <div className="song-card">

                <div className="record">

                  <div className="record-hole" />

                </div>

                <div>

                  <span className="eyebrow">
                    NOW PLAYING
                  </span>

                  <h3>
                    {data.songName ||
                      copy.song}
                  </h3>

                  <p>
                    {copy.songDescription}
                  </p>

                  {songHref ? (
                    <a
                      className="button primary small"
                      href={songHref}
                      target="_blank"
                      rel="noreferrer"
                    >

                      <Music2 size={15} />

                      Open Spotify

                    </a>
                  ) : (
                    <span className="song-missing">
                      A song is waiting
                      to be added.
                    </span>
                  )}

                </div>

              </div>

            </section>

            {/* PERSONAL MESSAGE */}

            <section className="gift-section hidden-words">

              <div className="section-label">

                05 — {copy.noteTitle}

              </div>

              <div className="quote-card">

                <span>
                  “
                </span>

                <p>
                  {data.prompt2 ||
                    copy.secret}
                </p>

                <span>
                  ”
                </span>

              </div>

            </section>

            {/* SECRET */}

            <section className="secret-section">

              <div className="section-label">

                06 — just one more thing

              </div>

              <p className="secret-intro">

                I saved the most important
                part for last.

              </p>

              <button
                className={`secret-envelope ${
                  secret
                    ? "secret-open"
                    : ""
                }`}
                onClick={() =>
                  setSecret(true)
                }
              >

                <LockKeyhole size={22} />

                <strong>

                  {secret
                    ? "Unlocked."
                    : copy.final}

                </strong>

                {!secret && (
                  <span>
                    Open when you're ready
                  </span>
                )}

              </button>

              {secret && (
                <div className="secret-message">

                  <div className="secret-stars">

                    {copy.doodles.join(
                      "　"
                    )}

                  </div>

                  <p>

                    {data.final ||
                      copy.secret}

                  </p>

                  <strong>

                    {data.sender} ♡

                  </strong>

                </div>
              )}

            </section>

            {/* LIORA FOOTER */}

            <footer className="gift-footer">

              <div>
                made especially for{" "}
                {data.recipient}
              </div>

              <span>
                with a ridiculous amount
                of care ♡
              </span>

              <div className="liora-footer">

                <div className="liora-heart">
                  ♡
                </div>

                <span>
                  This little world was made
                  with love by
                </span>

                <strong>
                  LIORA
                </strong>

                <small>
                  Digital experiences made
                  for people who care about
                  the little things.
                </small>

                <a
                  href="https://liora-designs.github.io/Liora/#/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Make something beautiful
                  for someone →
                </a>

                <a className="privacy-link" href="/privacy">
                  Privacy &amp; deleting a gift
                </a>

              </div>

            </footer>

          </div>
        )}

        {/* PHOTO MODAL */}

        {selectedPhoto && (
          <div
            className="photo-modal"
            onClick={() =>
              setSelectedPhoto(null)
            }
          >

            <button
              onClick={() =>
                setSelectedPhoto(null)
              }
            >
              <X />
            </button>

            <img
              src={selectedPhoto.src}
              alt=""
            />

            <p>
              {selectedPhoto.caption}
            </p>

          </div>
        )}

      </div>
    );
  }

  /* =========================================================
    START APP
    ========================================================= */

  createRoot(
    document.getElementById("root")
  ).render(
    /^\/privacy\/?$/.test(window.location.pathname)
      ? <PrivacyPage />
      : <App />
  );