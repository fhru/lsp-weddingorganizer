export default function FormCatalog(handleSubmit, form, setForm, setIsModal) {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">
      <div className="p-12 bg-slate-600 rounded-lg w-1/3">
        <h1 className="text-2xl font-bold mb-4">Form Input</h1>
        <form action="" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label htmlFor="name">Package Name</label>
            <input
              required
              type="text"
              name="name"
              className="border rounded-lg bg-white/20 px-4 py-2 outline-none"
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                console.log(form.name);
              }}
            />
            <label htmlFor="name">Price</label>
            <input
              required
              type="number"
              name="price"
              className="border rounded-lg bg-white/20 px-4 py-2 outline-none"
              value={form.price}
              onChange={(e) => {
                setForm({ ...form, price: e.target.value });
                console.log(form.price);
              }}
            />
            <label htmlFor="name">Description</label>
            <textarea
              required
              type="text"
              name="price"
              className="border rounded-lg bg-white/20 px-4 py-2 outline-none"
              value={form.description}
              onChange={(e) => {
                setForm({ ...form, description: e.target.value });
                console.log(form.description);
              }}
            />

            <label htmlFor="image">Gambar</label>
            {form.imagePreview && (
              <img
                src={form.imagePreview}
                alt="Preview"
                className="w-full h-40 object-cover rounded mb-2"
              />
            )}
            {!form.imagePreview && typeof form.image === 'string' && form.image && (
              <div className="mb-2">
                <span className="text-sm">Gambar saat ini:</span>
                <img
                  src={`/uploads/${form.image}`}
                  alt="Gambar saat ini"
                  className="w-full h-40 object-cover rounded mt-1"
                />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              name="image"
              className="border rounded-lg bg-white/20 px-4 py-2 outline-none"
              onChange={(e) => {
                const file = e.target.files && e.target.files[0];
                if (file) {
                  const previewUrl = URL.createObjectURL(file);
                  setForm({ ...form, image: file, imagePreview: previewUrl });
                }
              }}
            />
            <label htmlFor="statusPublish">Status Publish</label>
            <select
              required
              name="statusPublish"
              className="border rounded-lg bg-white/20 px-4 py-2 outline-none"
              value={form.status}
              onChange={(e) => {
                setForm({ ...form, status: e.target.value });
                console.log(form.status);
              }}
            >
              <option value="" className="bg-slate-800">
                Pilih status
              </option>
              <option value="Y" className="bg-slate-800">
                Yes
              </option>
              <option value="N" className="bg-slate-800">
                No
              </option>
            </select>

            <div className="mt-4 flex gap-4 w-full">
              <button
                type="button"
                className="px-4 py-2 bg-red-500 rounded-lg w-full cursor-pointer hover:bg-red-500/50"
                onClick={() => setIsModal(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 rounded-lg w-full cursor-pointer hover:bg-blue-500/50"
              >
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
