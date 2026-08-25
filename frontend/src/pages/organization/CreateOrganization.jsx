import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  createOrganization,
} from "../../features/organizations/organizationApi";

const CreateOrganization = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    website: "",
    email: "",
    phone: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] =
    useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      console.log(
        "Sending organization:",
        form
      );

      const data =
        await createOrganization(form);

      console.log(
        "Organization created:",
        data
      );

      navigate(
        `/organization/${data.organization._id}`
      );
    } catch (error) {
      console.error(
        "CREATE ORGANIZATION FRONTEND ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Unable to create organization"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">

      <div className="mx-auto max-w-xl">

        <h1 className="text-3xl font-bold">
          Create Organization
        </h1>

        <p className="mt-2 text-slate-400">
          Create your organization workspace and
          start managing events and members.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <div>
            <label className="mb-2 block">
              Organization Name *
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Example: GECM Tech Club"
              required
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Tell us about your organization"
              className="min-h-32 w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block">
              Website
            </label>

            <input
              type="url"
              name="website"
              value={form.website}
              onChange={handleChange}
              placeholder="https://example.com"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block">
              Organization Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="organization@example.com"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block">
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="9999999999"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
          >
            {loading
              ? "Creating Organization..."
              : "Create Organization"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default CreateOrganization;