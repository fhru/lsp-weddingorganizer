'use client';

import { useEffect, useState, use } from 'react';

export default function CatalogDetail({ params }) {
  const { id } = use(params);

  const [catalogues, setCatalogues] = useState([]);
  const [editedName, setEditedName] = useState('');

  useEffect(() => {
    fetch(`/api/catalog/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCatalogues(data);
        if (data.length > 0) {
          setEditedName(data[0].package_name);
        }
        console.log(data);
      })
      .catch((error) => console.log(error));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Updated name:', editedName);
  };

  return (
    <div className="flex items-center flex-col justify-center h-screen">
      {catalogues.map((catalog) => (
        <form key={catalog.catalogue_id} onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Package Name:</label>
            <input
              className="border rounded p-2 w-full"
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              placeholder="Enter package name"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Update
          </button>
        </form>
      ))}
    </div>
  );
}
