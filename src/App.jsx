import { useEffect, useState } from "react";
import { SharingArt, EmptyPlate, FoodBoxArt } from "./Art";
import "./App.css";

const emptyForm = {
  foodName: "",
  category: "Meals",
  quantity: "",
  unit: "Servings",
  donorName: "",
  pickupLocation: "",
  pickupStart: "",
  pickupEnd: "",
  allergens: "",
  handlingNotes: "",
};

const icons = { All: "🧺", Meals: "🍲", Produce: "🥦", Bakery: "🥖", Packaged: "🥫" };

async function api(path, options = {}) {
  const response = await fetch(`/api/donations${path}`, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

function App() {
  const [donations, setDonations] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  async function loadDonations() {
    try {
      setDonations(await api(""));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDonations();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      await api("", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          quantity: Number(form.quantity),
          pickupStart: new Date(form.pickupStart).toISOString(),
          pickupEnd: new Date(form.pickupEnd).toISOString(),
          allergens: form.allergens || "Not specified",
        }),
      });

      setForm(emptyForm);
      setShowForm(false);
      setMessage("Donation posted");
      await loadDonations();
    } catch (err) {
      setError(err.message);
    }
  }

  async function claimDonation(id) {
    const name = window.prompt("Enter your organization name");
    if (!name?.trim()) return;

    setError("");

    try {
      await api(`/${id}/claim`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ claimedBy: name.trim() }),
      });
      setMessage("Donation claimed");
      await loadDonations();
    } catch (err) {
      setError(err.message);
    }
  }

  async function collectDonation(id) {
    setError("");

    try {
      await api(`/${id}/collect`, { method: "PATCH" });
      setMessage("Marked as collected");
      await loadDonations();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteDonation(id) {
    if (!window.confirm("Delete this donation? This cannot be undone.")) return;

    setError("");

    try {
      await api(`/${id}`, { method: "DELETE" });
      setMessage("Donation deleted");
      await loadDonations();
    } catch (err) {
      setError(err.message);
    }
  }

  function openForm() {
    setShowForm(true);
    document.getElementById("post").scrollIntoView();
  }

  const filteredDonations = donations.filter((donation) => {
    const matchesSearch =
      `${donation.foodName} ${donation.donorName} ${donation.pickupLocation}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());

    const matchesCategory =
      categoryFilter === "All" || donation.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All" || donation.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <>
      <nav className="nav">
        <div className="wrap">
          <a href="#top" className="logo">FoodShare</a>
          <div className="links">
            <a href="#how">How it works</a>
            <a href="#list">Donations</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <button onClick={openForm}>Post food</button>
        </div>
      </nav>

      <header id="top" className="band">
        <div className="wrap hero">
          <div>
            <h1>Good food,<br />shared with care.</h1>
            <p>Connecting food donors with community organizations.</p>
            <div className="actions">
              <button onClick={openForm}>Post a donation</button>
              <a className="outline" href="#list">Find food</a>
            </div>
            <div className="stats">
              {["Total", "Available", "Claimed", "Collected"].map((status) => (
                <div key={status}>
                  <strong>
                    {status === "Total"
                      ? donations.length
                      : donations.filter((d) => d.status === status).length}
                  </strong>
                  {status}
                </div>
              ))}
            </div>
          </div>
          <div className="art-circle"><SharingArt /></div>
        </div>
      </header>

      <main>
        <section id="how" className="wrap">
          <h2>How it works</h2>
          <ol className="steps">
            <li><b>Post food</b>Add the food details and pickup time.</li>
            <li><b>Claim it</b>An organization claims the donation.</li>
            <li><b>Collect it</b>Pick it up and mark it collected.</li>
          </ol>
        </section>

        <div id="post" className="wrap">
          {showForm && (
            <>
              <div className="row">
                <h2>Post a donation</h2>
                <button className="outline" onClick={() => setShowForm(false)}>Close</button>
              </div>
            <form onSubmit={handleSubmit}>
              {[
                ["foodName", "Food name"],
                ["donorName", "Donor name"],
                ["pickupLocation", "Pickup location"],
                ["allergens", "Allergen information"],
                ["handlingNotes", "Storage and pickup notes"],
              ].map(([name, label]) => (
                <label key={name}>
                  {label}
                  <input
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required={!["allergens", "handlingNotes"].includes(name)}
                  />
                </label>
              ))}

              <label>
                Category
                <select name="category" value={form.category} onChange={handleChange}>
                  {["Meals", "Produce", "Bakery", "Packaged"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>

              <label>
                Quantity
                <input
                  type="number"
                  name="quantity"
                  min="1"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Unit
                <select name="unit" value={form.unit} onChange={handleChange}>
                  {["Servings", "Kg", "Boxes", "Packets"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>

              {[
                ["pickupStart", "Pickup start"],
                ["pickupEnd", "Pickup end"],
              ].map(([name, label]) => (
                <label key={name}>
                  {label}
                  <input
                    type="datetime-local"
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required
                  />
                </label>
              ))}

              <button type="submit">Save Donation</button>
            </form>
            </>
          )}
        </div>

        <section id="list" className="wrap">
          {error && <p className="error" role="alert">{error}</p>}
          <h2>Food donations</h2>

          <div className="categories">
            {Object.keys(icons).map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={categoryFilter === category}
                onClick={() => setCategoryFilter(category)}
              >
                <span aria-hidden="true">{icons[category]}</span>
                {category}
              </button>
            ))}
          </div>

          <div className="filters">
            <input
              aria-label="Search donations"
              placeholder="Search food, donor or location"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              {["All", "Available", "Claimed", "Collected"].map((status) => (
                <option key={status} value={status}>
                  {status === "All" ? "All statuses" : status}
                </option>
              ))}
            </select>
          </div>

          {loading && <p>Loading donations...</p>}
          {!loading && !error && filteredDonations.length === 0 && (
            <div className="empty">
              <EmptyPlate />
              <p>{donations.length ? "Nothing matches. Try another filter." : "No donations yet. Be the first to post!"}</p>
            </div>
          )}

          <div className="cards">
            {filteredDonations.map((donation) => (
              <article key={donation._id}>
                <div className="picture">
                  <span aria-hidden="true">{icons[donation.category]}</span>
                  <span className={`status ${donation.status.toLowerCase()}`}>{donation.status}</span>
                </div>
                <div className="info">
                  <h3>{donation.foodName}</h3>
                  <dl>
                    <dt>Donor</dt><dd>{donation.donorName}</dd>
                    <dt>Quantity</dt><dd>{donation.quantity} {donation.unit}</dd>
                    <dt>Location</dt><dd>{donation.pickupLocation}</dd>
                    <dt>Pickup ends</dt><dd>{new Date(donation.pickupEnd).toLocaleString()}</dd>
                    {donation.claimedBy && (<><dt>Claimed by</dt><dd>{donation.claimedBy}</dd></>)}
                  </dl>
                  <p className="allergens"><b>Allergens:</b> {donation.allergens || "Not specified"}</p>
                  {donation.handlingNotes && (
                    <p className="notes"><b>Pickup notes:</b> {donation.handlingNotes}</p>
                  )}
                  <div className="card-actions">
                    {donation.status === "Available" && (
                      <>
                        <button onClick={() => claimDonation(donation._id)}>Claim</button>
                        <button className="delete" onClick={() => deleteDonation(donation._id)}>Delete</button>
                      </>
                    )}
                    {donation.status === "Claimed" && (
                      <button onClick={() => collectDonation(donation._id)}>Mark collected</button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="wrap">
          <h2>Why donate food?</h2>
          <div className="about">
            <FoodBoxArt />
            <div>
              <p>
                Many children go to bed hungry. An empty stomach makes it hard to study,
                play or even smile. At the same time, plenty of good food is thrown away
                after weddings, parties and busy days at restaurants.
              </p>
              <p>
                You can change this. Post your extra food on FoodShare, and a community
                organization can claim it, collect it and take it to people who need it.
                Share only fresh, safe food and mention any allergens. Your one plate
                can be someone’s only good meal today.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="wrap">
          <h2>Contact us</h2>
          <div className="contacts">
            <div><b>Email</b>hello@foodshare.example</div>
            <div><b>Phone</b>+91 00000 00000</div>
            <div><b>Address</b>123 Demo Street, Sample City</div>
          </div>
        </section>
      </main>

      <div className="toast-area" role="status">
        {message && <div className="toast">✓ {message}</div>}
      </div>

      <footer>FoodShare: less waste, more meals.</footer>
    </>
  );
}

export default App;