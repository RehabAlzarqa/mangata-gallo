"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const pieces = [
  {
    name: "Orchid Ring",
    type: "Rings",
    price: 420,
    detail:
      "An oval pink morganite framed by two diamonds on a slender gold band.",
  },
  {
    name: "Dewdrop Pendant",
    type: "Necklaces",
    price: 340,
    detail: "A single round diamond suspended from a delicate gold chain.",
  },
  {
    name: "Arc Cuff",
    type: "Bracelets",
    price: 290,
    detail: "A polished open gold cuff with a small diamond at each end.",
  },
  {
    name: "Pearl Drops",
    type: "Earrings",
    price: 210,
    detail: "Gold hoops with a pair of luminous pearl drops.",
  },
];

function Photo({ index }: { index: number }) {
  return (
    <div
      role="img"
      aria-label={pieces[index].detail}
      className={"photo p" + index}
    />
  );
}

function Heart({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M12 21 3.6 12.6C-2 6.7 6.3-.8 12 5.3 17.7-.8 26 6.7 20.4 12.6Z" />
    </svg>
  );
}

function Logo() {
  return (
    <a href="#home">
      <Image
        unoptimized
        src="/mg/brand.png"
        width={2826}
        height={250}
        alt="Mangata & Gallo"
        className="brand"
      />
    </a>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [saved, setSaved] = useState<number[]>([]);
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const item = pieces[selected];

  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("mg-saved") || "[]");
      if (Array.isArray(ids))
        setSaved(pieces.map((_, i) => i).filter((i) => ids.includes(i)));
    } catch {
      /* Private browsing may disable storage. */
    }
  }, []);

  function toggle(i: number) {
    const next = saved.includes(i)
      ? saved.filter((id) => id !== i)
      : [...saved, i];
    setSaved(next);
    try {
      localStorage.setItem("mg-saved", JSON.stringify(next));
    } catch {}
  }

  return (
    <div id="home">
      <header className="flex items-center justify-between">
        <Logo />
        <nav className="flex gap-7">
          <a href="#home">Home</a>
          <a href="#collection" onClick={() => setFilter("All")}>
            Collection
          </a>
          <a href="#story">Our story</a>
        </nav>
        <a
          className="flex items-center gap-2"
          href="#collection"
          onClick={() => setFilter("Saved")}
          aria-label={"Saved pieces: " + saved.length}
        >
          <Heart filled={saved.length > 0} /> {saved.length}
        </a>
      </header>
      <main>
        <section className="hero grid md:grid-cols-2">
          <div className="copy flex flex-col items-start justify-center">
            <p className="label">The Orchid Collection</p>
            <h1>
              Fine jewelry
              <br />
              <em>in bloom.</em>
            </h1>
            <p>
              Delicate gold, soft pink stones and the gentle curves of an orchid
              petal.
            </p>
            <a
              className="cta"
              href="#collection"
              onClick={() => setFilter("All")}
            >
              Explore collection <span aria-hidden="true">↓</span>
            </a>
          </div>
          <button
            className="feature"
            aria-label="View Orchid Ring"
            onClick={() => {
              setSelected(0);
              dialog.current?.showModal();
            }}
          >
            <Photo index={0} />
            <span>Orchid Ring　↗</span>
          </button>
        </section>
        <section id="collection">
          <h2>The collection</h2>
          <div className="filters flex justify-center flex-wrap gap-x-6 gap-y-2">
            {["All", ...pieces.map((p) => p.type), "Saved"].map((name) => (
              <button
                key={name}
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8">
            {pieces.map((piece, i) => {
              if (
                filter !== "All" &&
                filter !== piece.type &&
                !(filter === "Saved" && saved.includes(i))
              )
                return null;
              return (
                <article className="relative" key={piece.name}>
                  <button
                    className="w-full text-left"
                    onClick={() => {
                      setSelected(i);
                      dialog.current?.showModal();
                    }}
                  >
                    <Photo index={i} />
                    <h3>{piece.name}</h3>€{piece.price}
                  </button>
                  <button
                    className="save"
                    aria-label={"Save " + piece.name}
                    aria-pressed={saved.includes(i)}
                    onClick={() => toggle(i)}
                  >
                    <Heart filled={saved.includes(i)} />
                  </button>
                </article>
              );
            })}
          </div>
          {filter === "Saved" && !saved.length && (
            <p className="text-center">
              No saved pieces yet.{" "}
              <button className="underline" onClick={() => setFilter("All")}>
                Browse all pieces
              </button>
            </p>
          )}
        </section>
        <section id="story">
          <p className="label">Our story</p>
          <h2>Mangata &amp; Gallo</h2>
          <p>
            Our Orchid collection began with a sketch of a single petal. Its
            outline became the curve of a cuff, its blush the color of a
            morganite ring.
          </p>
        </section>
      </main>
      <footer className="flex items-center justify-between flex-wrap gap-5">
        <Logo />
        <small>Portfolio concept · Illustrative prices</small>
        <a href="#home">Back to top ↑</a>
      </footer>
      <dialog
        aria-labelledby="product-name"
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <button
            className="save"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          <Photo index={selected} />
          <div className="p-6">
            <h2 id="product-name">{item.name}</h2>
            <p>€{item.price}</p>
            <p className="my-4">{item.detail}</p>
            <button className="cta" onClick={() => toggle(selected)}>
              {saved.includes(selected) ? "Remove from saved" : "Save piece"}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
