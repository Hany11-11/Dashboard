import { useState } from "react";

const Dashboard =({ updateHeader, updateNavbar, updateFooter })=> {
  const [title, setTitle] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [links, setLinks] = useState([
    { label: "", url: "" },
    { label: "", url: "" },
    { label: "", url: "" },
  ]);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleImageUpload = async () => {
    if (!imageFile) return;
    const formData = new FormData();
    formData.append("file", imageFile); 
    formData.append("upload_preset", "Dashboard Header Image");

    const res = await fetch(
      "https://api.cloudinary.com/v1_1/dssux5tkl/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );
    const data = await res.json();
    return data.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if nothing is filled
    const nothingFilled =
      !title.trim() &&
      !imageFile &&
      links.every((link) => !link.label.trim() && !link.url.trim()) &&
      !email.trim() &&
      !phone.trim() &&
      !address.trim();

    if (nothingFilled) {
      alert("Please fill at least one field to update.");
      return;
    }

    // Upload image if selected
    let imageUrl = null;
    if (imageFile) {
      imageUrl = await handleImageUpload();
    }

    // Update only changed fields
    if (title.trim() || imageUrl) {
      updateHeader(
        title.trim() || undefined, // undefined means keep old
        imageUrl || undefined
      );
    }

    if (links.some((link) => link.label.trim() || link.url.trim())) {
      updateNavbar(links);
    }

    if (email.trim() || phone.trim() || address.trim()) {
      updateFooter(
        email.trim() || undefined,
        phone.trim() || undefined,
        address.trim() || undefined
      );
    }
  };

  return (
    <form className="p-4 space-y-4" onSubmit={handleSubmit}>
      <h2 className="text-lg font-bold">Edit Header</h2>
      <input
        type="text"
        placeholder="Title"
        className="input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input type="file" onChange={(e) => setImageFile(e.target.files[0])} />

      <h2 className="text-lg font-bold">Edit Navbar</h2>
      {links.map((link, idx) => (
        <div key={idx} className="space-x-2">
          <input
            placeholder="Label"
            value={link.label}
            onChange={(e) => {
              const newLinks = [...links];
              newLinks[idx].label = e.target.value;
              setLinks(newLinks);
            }}
          />
          <input
            placeholder="URL"
            value={link.url}
            onChange={(e) => {
              const newLinks = [...links];
              newLinks[idx].url = e.target.value;
              setLinks(newLinks);
            }}
          />
        </div>
      ))}

      <h2 className="text-lg font-bold">Edit Footer</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="tel"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button
        type="submit"
        class="bg-gray-300 hover:bg-blue-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center"
      >
        Update
      </button>
    </form>
  );
}
export default Dashboard;
