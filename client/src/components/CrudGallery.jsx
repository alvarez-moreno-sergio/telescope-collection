import { useState } from "react";
import GalleryGrid from "./GalleryGrid";
import Modal from "./Modal";

export default function CrudGallery({ initialItems, title, apiRoute, refetch }) {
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

  const saveItem = async () => {
    if (editingItem) {
      // PUT request to backend
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("subtitle", form.subtitle);
      if (form.file) formData.append("image", form.file);

      await fetch(`http://localhost:5050/api/${apiRoute}/${editingItem.id}`, {
        method: "PUT",
        body: formData,
      });
    } else {
      // POST request to backend
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("subtitle", form.subtitle);
      formData.append("image", form.file);

      await fetch(`http://localhost:5050/api/${apiRoute}`, {
        method: "POST",
        body: formData,
      });
    }

    closeModal();
    refetch();
  };


  const deleteItem = async (id) => {
    await fetch(`http://localhost:5050/api/${apiRoute}/${id}`, { method: "DELETE" });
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
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (!file) return;
                const url = URL.createObjectURL(file); // preview in UI
                setForm({ ...form, image: url, file }); // store file for backend
              }}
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
