import { useEffect, useState } from "react"
import DustParticles from "../components/DustParticles"
import Lightbox from "../components/Lightbox"
import Reveal from "../components/Reveal"

const artworkImages = [
  { src: "/images/cover-forged-beyond-death.jpg", alt: "Forged Beyond Death cover art" },
  { src: "/images/cover-glyph.jpg", alt: "Glyph cover art" },
  { src: "/images/cover-inventia-hominum.jpg", alt: "Inventia Hominum cover art" },
  { src: "/images/cover-savior-complex.jpg", alt: "Savior Complex cover art" },
]

const liveImages = [
  { src: "/images/live/live-vocalist-jump.webp", alt: "OBELISK'S TORMENTOR — live performance" },
  { src: "/images/live/live-guitarist-smoke.webp", alt: "OBELISK'S TORMENTOR — live performance" },
  { src: "/images/live/live-drummer-solo.webp", alt: "OBELISK'S TORMENTOR — live performance" },
  { src: "/images/live/live-metal-blora-bersatu-01.webp", alt: "OBELISK'S TORMENTOR live at Metal Blora Bersatu" },
  { src: "/images/live/live-metal-blora-bersatu-02.webp", alt: "OBELISK'S TORMENTOR live at Metal Blora Bersatu" },
  { src: "/images/live/live-metal-blora-bersatu-03.webp", alt: "OBELISK'S TORMENTOR live at Metal Blora Bersatu" },
  { src: "/images/live/live-metal-blora-bersatu-04.webp", alt: "OBELISK'S TORMENTOR live at Metal Blora Bersatu" },
  { src: "/images/live/live-penghuni-kota-mati-01.jpg", alt: "OBELISK'S TORMENTOR live at Penghuni Kota Mati" },
  { src: "/images/live/live-penghuni-kota-mati-02.jpg", alt: "OBELISK'S TORMENTOR live at Penghuni Kota Mati" },
  { src: "/images/live/live-penghuni-kota-mati-03.jpg", alt: "OBELISK'S TORMENTOR live at Penghuni Kota Mati" },
  { src: "/images/live/live-group-backstage.webp", alt: "OBELISK'S TORMENTOR backstage" },
]

const videos = [
  { id: "WK_vaRPFmnc", title: "Undead Knox (Official Music Video)" },
  { id: "ybpw64F57a4", title: "Apithano (Official Video)" },
  { id: "Wy6SohitLSM", title: "Live at Metal Blora Bersatu #11" },
]

// The featured video sits at the very top of the page (/media#dualitas), because the band
// sends people straight here. Before it premieres: the thumbnail, darkened, with the date,
// deliberately not a link. Once `youtubeId` is filled in AND the premiere time has passed,
// the same slot turns into the player with a "Watch on YouTube" button underneath.
const featured = {
  title: "Dualitas (Official Lyric Video)",
  thumb: "/images/thumbnail-dualitas-lyric-video.jpg",
  date: "13.12.2026",
  dateLong: "13 December 2026",
  premiere: "2026-12-13T10:00:00+07:00", // YouTube premiere, 13 Dec 2026 10:00 WIB
  youtubeId: "s1inCE3t-Bw", // https://youtu.be/s1inCE3t-Bw
}

const allImages = [...artworkImages, ...liveImages]

function FeaturedVideo() {
  const at = Date.parse(featured.premiere)
  const [now, setNow] = useState(() => Date.now())
  // someone who has the page open at 10:00 sees it switch without reloading
  useEffect(() => {
    const ms = at - Date.now()
    if (ms <= 0 || ms > 2_000_000_000) return
    const id = window.setTimeout(() => setNow(Date.now()), ms + 1000)
    return () => window.clearTimeout(id)
  }, [at])
  const released = featured.youtubeId !== "" && now >= at
  return (
    <>
      <p className="text-xs uppercase tracking-[0.35em] text-gold">
        {released ? "Out now" : "Premiere"} &middot; Official lyric video
      </p>
      {released ? (
        <div className="mt-4 aspect-video w-full border border-gold/40 bg-charcoal">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${featured.youtubeId}`}
            title={featured.title}
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div
          className="relative mt-4 aspect-video w-full cursor-default select-none overflow-hidden border border-gold/40 bg-charcoal"
          aria-label={`${featured.title}, premieres ${featured.dateLong}`}
        >
          <img
            src={featured.thumb}
            alt=""
            className="h-full w-full object-cover opacity-35 blur-[1px] grayscale-[35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
          {/* on wide screens sit over the artwork, clear of the title baked into the thumbnail */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center sm:left-[56%]">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-gold/50 sm:h-8 sm:w-8" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.35em] text-gold sm:text-sm">Coming soon</p>
            <p className="mt-2 text-2xl tracking-[0.18em] text-parchment">{featured.date}</p>
          </div>
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-parchment-dim">
          {featured.title}
          {released ? "" : ` · premieres ${featured.dateLong} on YouTube`}
        </p>
        {released && (
          <a
            href={`https://www.youtube.com/watch?v=${featured.youtubeId}`}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-block border border-gold/60 px-6 py-2.5 text-sm uppercase tracking-[0.2em] hover:bg-gold/10 hover:text-gold"
          >
            Watch on YouTube
          </a>
        )}
      </div>
    </>
  )
}

export default function Media() {
  const [active, setActive] = useState<number | null>(null)

  // React renders after the browser tried the #anchor, so jump to it once the page exists
  useEffect(() => {
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    }
  }, [])

  return (
    <section className="relative overflow-hidden px-6 py-20 sm:px-8">
      <DustParticles count={18} />
      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <h1 className="text-3xl sm:text-4xl">Media</h1>
          <p className="mt-4 max-w-xl text-parchment-dim">Artwork and photography from the archive.</p>
        </Reveal>

        <section id="dualitas" className="mx-auto mt-12 w-full scroll-mt-28 sm:w-2/3">
          <Reveal delay={20}>
            <FeaturedVideo />
          </Reveal>
        </section>

        <Reveal delay={40}>
          <h2 className="mt-14 text-xl uppercase tracking-widest text-sand">Artwork</h2>
        </Reveal>
        {/* The newest album is featured large; the earlier releases sit in one row below it. */}
        <Reveal className="mx-auto mt-6 w-full sm:w-2/3">
          <button
            type="button"
            onClick={() => setActive(0)}
            className="block w-full outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <img
              src={artworkImages[0].src}
              alt={artworkImages[0].alt}
              loading="lazy"
              className="aspect-square w-full border border-gold/40 object-cover transition hover:opacity-90"
            />
          </button>
        </Reveal>
        <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
          {artworkImages.map((img, i) => i === 0 ? null : (
            <Reveal key={img.src} delay={i * 60}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="block w-full outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-square w-full border border-stone/60 object-cover transition hover:opacity-80"
                />
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={40}>
          <h2 className="mt-16 text-xl uppercase tracking-widest text-sand">Live</h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {liveImages.map((img, i) => (
            <Reveal key={img.src} delay={i * 60}>
              <button
                type="button"
                onClick={() => setActive(artworkImages.length + i)}
                className="block w-full outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-square w-full border border-stone/60 object-cover transition hover:opacity-80"
                />
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={40}>
          <h2 className="mt-16 text-xl uppercase tracking-widest text-sand">Videos</h2>
        </Reveal>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {videos.map((v, i) => (
            <Reveal key={v.id} delay={i * 60}>
              <div className="aspect-video w-full border border-stone/60 bg-charcoal">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                  title={v.title}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="mt-2 text-sm text-parchment-dim">{v.title}</p>
            </Reveal>
          ))}
        </div>

        {active !== null && (
          <Lightbox src={allImages[active].src} alt={allImages[active].alt} onClose={() => setActive(null)} />
        )}
      </div>
    </section>
  )
}
