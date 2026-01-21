import { useState } from "react";
import GalleryGrid from "./GalleryGrid";
import Modal from "./Modal";

export default function CrudGallery({ initialItems, title }) {
  const [items, setItems] = useState(initialItems);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({ title: "", subtitle: "", image: "" });

  const openModal = (item = null) => {
    setEditingItem(item);
    setForm(item ? { ...item } : { title: "", subtitle: "", image: "" });
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const saveItem = () => {
    if (editingItem) {
      setItems((prev) =>
        prev.map((i) => (i.id === editingItem.id ? { ...i, ...form } : i))
      );
    } else {
      setItems((prev) => [...prev, { ...form, id: Date.now() }]);
    }
    closeModal();
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <main className="flex-1 p-12 lg:p-20 overflow-y-auto">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-serif">{title}</h1>
          <button
            className="px-4 py-2 bg-white text-black uppercase tracking-widest"
            onClick={() => openModal()}
          >
            Add {title.slice(0, -1)}
          </button>
        </div>

        <GalleryGrid
          items={items.map((i) => ({
            ...i,
            onEdit: () => openModal(i),
            onDelete: () => deleteItem(i.id),
          }))}
        />

        <Modal isOpen={isModalOpen} onClose={closeModal}>
          <h2 className="text-2xl font-serif mb-4">
            {editingItem ? `Edit ${title.slice(0, -1)}` : `Add ${title.slice(0, -1)}`}
          </h2>
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Title"
              className="p-2 text-black"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <input
              type="text"
              placeholder="Subtitle"
              className="p-2 text-black"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
            <input
              type="text"
              placeholder="Image URL"
              className="p-2 text-black"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
            <button
              className="px-4 py-2 bg-white text-black uppercase tracking-widest"
              onClick={saveItem}
            >
              Save
            </button>
          </div>
        </Modal>
      </div>
    </main>
  );
}
