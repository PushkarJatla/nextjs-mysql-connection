import { useForm } from "react-hook-form";
import { useState } from "react";
import axios from "axios";

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [message, setMessage] = useState("");

 const onSubmit = async (data) => {
  try {
    const formData = new FormData();

    // append all text fields
    formData.append("name", data.name);
    formData.append("address", data.address);
    formData.append("city", data.city);
    formData.append("state", data.state);
    formData.append("contact", data.contact);
    formData.append("email_id", data.email_id);

    // ✅ FIX: append only the first file, not the whole FileList
    if (data.image && data.image[0]) {
      formData.append("image", data.image[0]);
    }

    const res = await axios.post("/api/addSchool", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setMessage(res.data.message);
    reset();
  } catch (err) {
    console.error(err);
    setMessage("Error adding school");
  }
};


  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg"
        encType="multipart/form-data"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Add School</h2>

        {/* School Name */}
        <div className="mb-3">
          <label className="block mb-1">School Name</label>
          <input
            type="text"
            {...register("name", { required: "School name is required" })}
            className="w-full border p-2 rounded"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        {/* Address */}
        <div className="mb-3">
          <label className="block mb-1">Address</label>
          <input
            type="text"
            {...register("address", { required: "Address is required" })}
            className="w-full border p-2 rounded"
          />
          {errors.address && (
            <p className="text-red-500">{errors.address.message}</p>
          )}
        </div>

        {/* City */}
        <div className="mb-3">
          <label className="block mb-1">City</label>
          <input
            type="text"
            {...register("city", { required: "City is required" })}
            className="w-full border p-2 rounded"
          />
          {errors.city && <p className="text-red-500">{errors.city.message}</p>}
        </div>

        {/* State */}
        <div className="mb-3">
          <label className="block mb-1">State</label>
          <input
            type="text"
            {...register("state", { required: "State is required" })}
            className="w-full border p-2 rounded"
          />
          {errors.state && (
            <p className="text-red-500">{errors.state.message}</p>
          )}
        </div>

        {/* Contact */}
        <div className="mb-3">
          <label className="block mb-1">Contact</label>
          <input
            type="tel"
            {...register("contact", {
              required: "Contact is required",
              pattern: { value: /^[0-9]+$/, message: "Only numbers allowed" },
            })}
            className="w-full border p-2 rounded"
          />
          {errors.contact && (
            <p className="text-red-500">{errors.contact.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="block mb-1">Email</label>
          <input
            type="email"
            {...register("email_id", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email format",
              },
            })}
            className="w-full border p-2 rounded"
          />
          {errors.email_id && (
            <p className="text-red-500">{errors.email_id.message}</p>
          )}
        </div>

        {/* Image */}
        <div className="mb-3">
          <label className="block mb-1">School Image</label>
          <input
            type="file"
            {...register("image", { required: "Image is required" })}
            className="w-full"
          />
          {errors.image && (
            <p className="text-red-500">{errors.image.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Add School
        </button>

        {message && <p className="mt-3 text-center">{message}</p>}
      </form>
    </div>
  );
}
