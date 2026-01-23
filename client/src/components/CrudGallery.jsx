import { useState } from "react";
import GalleryGrid from "./GalleryGrid";
import Modal from "./Modal";

export default function CrudGallery({
  title,
  items,
  onCreate,
  onUpdate,
  onDelete,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    image: "",
    file: null,
  });

  const openModal = (item = null) => {
    setEditingItem(item);
    setForm(
      item
        ? { title: item.title, subtitle: item.subtitle, image: item.image, file: null }
        : { title: "", subtitle: "", image: "", file: null }
    );
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (form.image) URL.revokeObjectURL(form.image);
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const saveItem = async () => {
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("subtitle", form.subtitle);
    if (form.file) formData.append("image", form.file);

    if (editingItem) {
      await onUpdate(editingItem.id, formData);
    } else {
      await onCreate(formData);
    }

    closeModal();
  };

  return (
    <main className="flex-1 p-12 lg:p-20 overflow-y-auto">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-serif">{title}</h1>
          <button
            className="px-4 py-2 bg-white text-black uppercase tracking-widest"
            onClick={() => openModal()}
          >
            Add {title.slice(0, -1)}
          </button>
        </div>

        {/* Gallery */}
        <GalleryGrid items={items} onEdit={openModal} onDelete={onDelete} />

        {/* Modal */}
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

                if (form.image) {
                  URL.revokeObjectURL(form.image);
                }

                const previewUrl = URL.createObjectURL(file);
                setForm({ ...form, file, image: previewUrl });
              }}
            />

            {form.image && (
              <img
                src={form.image}
                alt="Preview"
                className="h-48 object-cover rounded"
              />
            )}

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
