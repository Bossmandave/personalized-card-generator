import React, { useEffect, useState, useCallback } from "react";
import SearchBar from "../components/SearchBar";
import ImageGrid from "../components/ImageGrid";
import Pagination from "../components/Pagination";
import CardPreview from "../components/CardPreview";
import FontSelector from "../components/FontSelector";
import useDebounce from "../hooks/useDebounce";
import { fetchRandomPhotos, searchPhotos } from "../utils/unsplash";

export default function Home() {
  // app state
  const [images, setImages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 450);

  // pagination for search results
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // font/color controls
  const [fontId, setFontId] = useState("inter");
  const [color, setColor] = useState("#ffffff");

  const loadRandom = useCallback(async () => {
    try {
      const data = await fetchRandomPhotos(4);
      // Unsplash returns an array
      setImages(data);
      setTotalPages(1);
      setPage(1);
    } catch (err) {
      console.error(err);
      setImages([]);
    }
  }, []);

  const loadSearch = useCallback(
    async (q, p = 1) => {
      if (!q || q.trim().length === 0) {
        await loadRandom();
        return;
      }
      try {
        const res = await searchPhotos(q, p, 12); // fetch 12 for grid pages (3 rows of 4)
        setImages(res.results);
        setTotalPages(res.total_pages || 1);
      } catch (err) {
        console.error(err);
        setImages([]);
      }
    },
    [loadRandom]
  );

  // initial: random
  useEffect(() => {
    loadRandom();
  }, [loadRandom]);

  // load search when debounced changes or page changes
  useEffect(() => {
    setSelected(null);
    setPage(1);
    if (debouncedSearch) {
      loadSearch(debouncedSearch, 1);
    } else {
      loadRandom();
    }
  }, [debouncedSearch, loadSearch]);

  // when page changes (only used for search)
  useEffect(() => {
    if (debouncedSearch) {
      loadSearch(debouncedSearch, page);
    }
  }, [page, debouncedSearch, loadSearch]);

  return (
    <div className="py-8">
      <header className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center mb-2">
          Thank You Card Generator
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Choose an image, type your name, pick a font & color, then download
          your card.
        </p>
      </header>

      <main>
        <section className="mb-6">
          <SearchBar value={search} onChange={setSearch} />
        </section>

        <section>
          <ImageGrid
            images={images}
            onSelect={setSelected}
            selectedId={selected?.id}
          />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </section>

        <section className="max-w-4xl mx-auto px-4 mt-6">
          <div className="bg-white p-4 rounded-xl shadow-md flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type the name to appear on the card"
                className="w-full p-3 border rounded-md"
              />

              <div className="flex gap-4 items-center mt-4">
                <FontSelector value={fontId} onChange={setFontId} />
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-700">Text color</label>
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-4 text-sm text-gray-600">
                <strong>Selected image:</strong>{" "}
                {selected ? selected.user?.name || "Unknown" : "None"}
                <div className="mt-2">
                  <button
                    onClick={() => {
                      setSelected(null);
                      setName("");
                      setColor("#ffffff");
                      setFontId("inter");
                    }}
                    className="text-sm text-red-500 underline"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full md:w-80 shrink-0 flex flex-col items-center">
              <div className="mb-2 text-sm text-gray-600">Preview</div>
              <CardPreview
                image={selected}
                name={name}
                fontId={fontId}
                color={color}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
