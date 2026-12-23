//for some setting up

import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plus,
  ImagePlus,
  Image as ImageIcon,
  Pencil,
  Trash2,
  Upload,
  X,
  Save,
  LoaderCircle,
  ExternalLink,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
  Eye,
} from "lucide-react";
import { mainAPI } from "../api";

// Replace with your configured Axios instance/base URL when ready.
const BASE_API = `${mainAPI}/site-controls`
const API = `${BASE_API}/get-cards` //"/api/admin/home-header-cards";

const MAX_CARDS = 6;
const MAX_IMAGE_SIZE = 1024 * 1024;

const PRESET_LINKS = [
  { label: "Register", value: "/register" },
  { label: "Login", value: "/login" },
  { label: "About", value: "/about" },
];

const EMPTY_FORM = {
  title: "",
  description: "",
  buttonText: "",
  link: "/register",
  linkType: "preset",
};

const getPayload = (response) =>
  response.data?.data || response.data;

export function HomeHeaderSliderSetUp() {
  const [cards, setCards] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [mode, setMode] = useState("preview");
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [message, setMessage] = useState(null);
  const fileInputRef = useRef(null);

  // Notification helper
  const notify = (type, text) => {
    setMessage({ type, text });

    setTimeout(() => {
      setMessage(null);
    }, 3500);
  };

  // 1. Fetch lightweight card collection
  const fetchCards = useCallback(async (preferredId = null) => {
    setLoading(true);

    try {
      const response = await axios.get(API);
      const result = getPayload(response);

      const fetchedCards = result.cards || [];

      setCards(fetchedCards);

      if (fetchedCards.length === 0) {
        setSelectedId(null);
        setSelectedCard(null);
        setMode("preview");
        return;
      }

      const nextId =
        preferredId &&
        fetchedCards.some((card) => card._id === preferredId)
          ? preferredId
          : fetchedCards[0]._id;

      setSelectedId(nextId);
    } catch (error) {
      notify(
        "error",
        error.response?.data?.message || "Unable to fetch slider cards."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  // 2. Fetch selected card's full information
  useEffect(() => {
    if (!selectedId || mode !== "preview") return;

    let cancelled = false;

    const fetchDetails = async () => {
      setDetailLoading(true);
      setSelectedCard(null);

      try {
        const response = await axios.get(`${BASE_API}/get-card/${selectedId}`);
        const result = getPayload(response);

        if (!cancelled) {
          setSelectedCard(result.card || result);
        }
      } catch (error) {
        if (!cancelled) {
          notify("error", "Unable to load selected card.");
        }
      } finally {
        if (!cancelled) {
          setDetailLoading(false);
        }
      }
    };

    fetchDetails();

    return () => {
      cancelled = true;
    };
  }, [selectedId, mode]);

  // 3. Select a card from the collection
  const selectCard = (id) => {
    setMode("preview");
    setSelectedId(id);
  };

  // 4. Open create form
  const openCreate = () => {
    if (cards.length >= MAX_CARDS) {
      notify("error", "Maximum of six cards allowed.");
      return;
    }

    setSelectedId(null);
    setSelectedCard(null);
    setForm({ ...EMPTY_FORM });
    setImageFile(null);
    setImagePreview("");
    setMode("create");
  };

  // 5. Open edit form
  const openEdit = () => {
    if (!selectedCard) return;

    const knownLink = PRESET_LINKS.some(
      (item) => item.value === selectedCard.link
    );

    setForm({
      title: selectedCard.title || "",
      description: selectedCard.description || "",
      buttonText: selectedCard.buttonText || "",
      link: selectedCard.link || "/register",
      linkType: knownLink ? "preset" : "custom",
    });

    setImageFile(null);
    setImagePreview(
      selectedCard.imageUrl || selectedCard.image || ""
    );

    setMode("edit");
  };

  // 6. Form input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 7. Image selection and validation
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      notify("error", "Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      notify("error", "Image must not exceed 1MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // 8. Submit create/edit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      notify("error", "Title and description are required.");
      return;
    }

    if (!form.buttonText.trim() || !form.link.trim()) {
      notify("error", "Button text and link are required.");
      return;
    }

    if (mode === "create" && !imageFile) {
      notify("error", "Please upload a card image.");
      return;
    }

    const payload = new FormData();

    payload.append("title", form.title.trim());
    payload.append("description", form.description.trim());
    payload.append("buttonText", form.buttonText.trim());
    payload.append("link", form.link.trim());

    if (imageFile) {
      payload.append("image", imageFile);
    }

    setSaving(true);

    try {
      if (mode === "create") {
        const response = await axios.post(`${BASE_API}/add-card`, payload);

        const result = getPayload(response);
        const newId =
          result.card?._id || result._id;

        await fetchCards(newId);

        notify("success", "New slider card added successfully!");
      } else {
        await axios.put(
          `${BASE_API}/edit-card/${selectedId}`,
          payload
        );

        await fetchCards(selectedId);

        notify("success", "Slider card updated successfully!");
      }

      setImageFile(null);
      setMode("preview");
    } catch (error) {
      notify(
        "error",
        error.response?.data?.message || "Unable to save card."
      );
    } finally {
      setSaving(false);
    }
  };

  // 9. Delete selected card
  const handleDelete = async () => {
    if (!selectedId) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this slider card?"
    );

    if (!confirmed) return;

    setDeleting(true);

    try {
      await axios.delete(`${BASE_API}/delete-card/${selectedId}`);

      setSelectedId(null);
      setSelectedCard(null);

      await fetchCards();

      notify("success", "Slider card deleted successfully!");
    } catch (error) {
      notify(
        "error",
        error.response?.data?.message || "Unable to delete card."
      );
    } finally {
      setDeleting(false);
    }
  };

  const cancelForm = () => {
    setMode("preview");
    setImageFile(null);
    setImagePreview("");
  };

  const imageUrl =
    selectedCard?.imageUrl || selectedCard?.image;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 pb-10">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Home Header Slider
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Manage the cards displayed on your homepage.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
            {cards.length} / {MAX_CARDS} cards
          </span>

          <button
            onClick={() => fetchCards(selectedId)}
            disabled={loading}
            className="p-2 rounded-lg border hover:bg-gray-100 dark:hover:bg-gray-800"
            title="Refresh cards"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
          </button>
        </div>
      </div>

      {/* NOTIFICATIONS */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`flex items-center gap-3 p-3 rounded-xl text-sm ${
              message.type === "success"
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
            }`}
          >
            {message.type === "success"
              ? <CheckCircle2 size={18} />
              : <AlertCircle size={18} />}

            {message.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">

        {/* LEFT: CARD COLLECTION */}
        <section className="border border-gray-200 dark:border-gray-800 rounded-2xl p-4 space-y-4">

          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Added Cards
            </h3>

            <span className="text-xs text-gray-400">
              Maximum 6
            </span>
          </div>

          {/* Initial loading skeleton */}
          {loading && (
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse h-14 bg-gray-100 dark:bg-gray-800 rounded-xl"
                />
              ))}
            </div>
          )}

          {!loading && cards.length === 0 && (
            <div className="py-10 text-center space-y-2">
              <ImageIcon
                size={32}
                className="mx-auto text-gray-400"
              />

              <p className="text-sm text-gray-500">
                No slider cards added yet.
              </p>
            </div>
          )}

          {/* Card list */}
          {!loading && (
            <div className="space-y-2">
              {cards.map((card, index) => (
                <motion.button
                  key={card._id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => selectCard(card._id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition ${
                    selectedId === card._id && mode === "preview"
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                      : "border-transparent bg-gray-50 dark:bg-gray-800/60 hover:border-gray-300"
                  }`}
                >
                  <span className="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 flex items-center justify-center text-xs font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="block font-medium text-sm truncate text-gray-800 dark:text-gray-100">
                      {card.title}
                    </span>

                    <span className="block text-xs text-gray-400">
                      {card.buttonText}
                    </span>
                  </span>

                  <span className="text-gray-400">
                    <ArrowUpRight size={16} />
                  </span>
                </motion.button>
              ))}
            </div>
          )}

          {/* ADD CARD */}
          {!loading && cards.length < MAX_CARDS && (
            <button
              onClick={openCreate}
              className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:border-blue-500 hover:text-blue-500 transition"
            >
              <Plus size={18} />
              Add New Card
            </button>
          )}

          {!loading && cards.length >= MAX_CARDS && (
            <p className="text-xs text-center text-gray-400">
              Maximum card limit reached.
            </p>
          )}

        </section>

        {/* RIGHT: DETAILS / FORM */}
        <section className="border border-gray-200 dark:border-gray-800 rounded-2xl p-5 min-w-0">

          {/* CREATE / EDIT FORM */}
          {(mode === "create" || mode === "edit") && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-lg">
                    {mode === "create" ? "Add New Card" : "Edit Card"}
                  </h3>

                  <p className="text-xs text-gray-500">
                    Complete the fields below.
                  </p>
                </div>

                <button
                  onClick={cancelForm}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* TITLE */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-semibold">
                      Card Title
                    </label>

                    <span className="text-xs text-gray-400">
                      {form.title.length}/60
                    </span>
                  </div>

                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    maxLength={60}
                    required
                    placeholder="Enter card heading"
                    className="w-full p-3 rounded-xl border bg-transparent outline-none focus:border-blue-500"
                  />
                </div>

                {/* DESCRIPTION */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-semibold">
                      Description
                    </label>

                    <span className="text-xs text-gray-400">
                      {form.description.length}/300
                    </span>
                  </div>

                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    maxLength={300}
                    required
                    rows={4}
                    placeholder="Write the card description..."
                    className="w-full p-3 rounded-xl border bg-transparent outline-none resize-none focus:border-blue-500"
                  />
                </div>

                {/* BUTTON TEXT */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-semibold">
                      Action Button Text
                    </label>

                    <span className="text-xs text-gray-400">
                      {form.buttonText.length}/25
                    </span>
                  </div>

                  <input
                    name="buttonText"
                    value={form.buttonText}
                    onChange={handleChange}
                    maxLength={25}
                    required
                    placeholder="e.g. Get Started"
                    className="w-full p-3 rounded-xl border bg-transparent outline-none focus:border-blue-500"
                  />
                </div>

                {/* LINK TYPE */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Button Destination
                  </label>

                  <select
                    value={form.linkType}
                    onChange={(e) => {
                      const type = e.target.value;

                      setForm((prev) => ({
                        ...prev,
                        linkType: type,
                        link:
                          type === "preset"
                            ? "/register"
                            : "",
                      }));
                    }}
                    className="w-full p-3 rounded-xl border bg-transparent outline-none"
                  >
                    <option value="preset">
                      Choose a predefined page
                    </option>

                    <option value="custom">
                      Enter a custom link
                    </option>
                  </select>

                  {form.linkType === "preset" ? (
                    <select
                      name="link"
                      value={form.link}
                      onChange={handleChange}
                      className="w-full p-3 mt-3 rounded-xl border bg-transparent outline-none"
                    >
                      {PRESET_LINKS.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label} ({item.value})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      name="link"
                      value={form.link}
                      onChange={handleChange}
                      required
                      placeholder="https://example.com or /custom-page"
                      className="w-full p-3 mt-3 rounded-xl border bg-transparent outline-none focus:border-blue-500"
                    />
                  )}
                </div>

                {/* IMAGE UPLOAD */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Card Image
                  </label>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                  {imagePreview ? (
                    <div className="relative rounded-xl overflow-hidden border">
                      <img
                        src={imagePreview}
                        alt="Card preview"
                        className="w-full h-52 object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-3 right-3 px-3 py-2 rounded-lg bg-black/70 text-white text-xs flex items-center gap-2"
                      >
                        <Upload size={15} />
                        Change Image
                      </button>

                      {imageFile && (
                        <span className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                          New image selected
                        </span>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full h-44 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 text-gray-500 hover:border-blue-500 transition"
                    >
                      <ImagePlus size={32} />

                      <span className="text-sm font-medium">
                        Click to upload image
                      </span>

                      <span className="text-xs">
                        Maximum size: 1MB
                      </span>
                    </button>
                  )}

                  <p className="text-xs text-gray-400 mt-2">
                    {imageFile
                      ? `${imageFile.name} · ${(imageFile.size / 1024).toFixed(1)} KB`
                      : "Recommended: landscape image, preferably 16:9."}
                  </p>
                </div>

                {/* FORM ACTIONS */}
                <div className="flex flex-wrap gap-3 pt-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 min-w-36 flex justify-center items-center gap-2 p-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60"
                  >
                    {saving ? (
                      <LoaderCircle className="animate-spin" size={18} />
                    ) : (
                      <Save size={18} />
                    )}

                    {saving ? "Saving..." : "Save Card"}
                  </button>

                  <button
                    type="button"
                    onClick={cancelForm}
                    disabled={saving}
                    className="px-5 py-3 rounded-xl border font-medium"
                  >
                    Cancel
                  </button>
                </div>

              </form>
            </motion.div>
          )}

          {/* PREVIEW MODE */}
          {mode === "preview" && (
            <>
              {!selectedId && !loading && (
                <div className="h-full min-h-72 flex flex-col items-center justify-center text-gray-400 gap-3">
                  <ImageIcon size={40} />
                  <p className="text-sm">
                    Select a card or create a new one.
                  </p>
                </div>
              )}

              {detailLoading && (
                <div className="animate-pulse space-y-4">
                  <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-800 rounded" />
                  <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-xl" />
                  <div className="h-5 w-2/3 bg-gray-200 dark:bg-gray-800 rounded" />
                  <div className="h-5 w-1/2 bg-gray-200 dark:bg-gray-800 rounded" />
                </div>
              )}

              {!detailLoading && selectedCard && (
                <motion.div
                  key={selectedCard._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-lg">
                        Card Preview
                      </h3>

                      <p className="text-xs text-gray-500">
                        Full card information
                      </p>
                    </div>

                    <Eye size={20} className="text-gray-400" />
                  </div>

                  {/* IMAGE */}
                  <div className="w-full h-64 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={selectedCard.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon size={40} />
                      </div>
                    )}
                  </div>

                  {/* TEXT */}
                  <div className="space-y-3">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedCard.title}
                    </h2>

                    <p className="text-sm leading-7 text-gray-600 dark:text-gray-300 whitespace-pre-wrap">
                      {selectedCard.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <span className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg text-sm font-semibold">
                        {selectedCard.buttonText}
                        <ExternalLink size={15} />
                      </span>

                      <span className="text-xs text-gray-400 break-all">
                        {selectedCard.link}
                      </span>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="border-t pt-5 flex flex-wrap gap-3">
                    <button
                      onClick={openEdit}
                      className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
                    >
                      <Pencil size={17} />
                      Edit Card
                    </button>

                    <button
                      onClick={handleDelete}
                      disabled={deleting}
                      className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border border-red-300 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-50"
                    >
                      {deleting ? (
                        <LoaderCircle size={17} className="animate-spin" />
                      ) : (
                        <Trash2 size={17} />
                      )}

                      Delete
                    </button>
                  </div>
                </motion.div>
              )}
            </>
          )}

        </section>
      </div>
    </div>
  );
}


//2. Alert/Promotional Boxes