import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight, CalendarDays, MapPin, Search, Ticket, Menu, X,
  Sparkles, Music2, Mic2, Palette, Footprints, UserRound, LogOut,
  CheckCircle2, ShieldCheck, Plus, Minus, LayoutDashboard, Heart, Clock3
} from 'lucide-react';
import { request } from './services/api';
import { QRCodeSVG } from 'qrcode.react';

type EventItem = {
  id: string;
  code: string;
  name: string;
  description: string;
  venue: string;
  category: string;
  imageUrl?: string;
  date: string;
  price: string | number;
  totalSeats: number;
  seatsAvailable: number;
};

const demo: EventItem[] = [
  {
    id: 'demo-1',
    code: 'EV-MUSIC-01',
    name: 'Neon Frequencies',
    description: 'An immersive night of electronic sound, light and movement featuring boundary-pushing artists.',
    venue: 'The Dome, Mumbai',
    category: 'Music',
    imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1000&q=85',
    date: '2027-01-17T19:30:00.000Z',
    price: 1499,
    totalSeats: 120,
    seatsAvailable: 84
  },
  {
    id: 'demo-2',
    code: 'EV-ART-02',
    name: 'The Art After Dark',
    description: 'A late-night celebration of contemporary art, installations and creative culture.',
    venue: 'Jio World Garden, Mumbai',
    category: 'Art',
    imageUrl: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85',
    date: '2027-01-23T18:00:00.000Z',
    price: 799,
    totalSeats: 100,
    seatsAvailable: 42
  },
  {
    id: 'demo-3',
    code: 'EV-TECH-03',
    name: 'Future Forward Summit',
    description: 'Ideas, builders and bold conversations shaping the next decade of technology.',
    venue: 'BKC Convention Centre',
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=85',
    date: '2027-02-04T09:00:00.000Z',
    price: 2499,
    totalSeats: 150,
    seatsAvailable: 120
  },
  {
    id: 'demo-4',
    code: 'EV-CULT-04',
    name: 'Sundown Sessions',
    description: 'An open-air music and food experience made for golden-hour memories.',
    venue: 'Aarey Open Grounds, Mumbai',
    category: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=85',
    date: '2027-02-14T16:30:00.000Z',
    price: 999,
    totalSeats: 80,
    seatsAvailable: 18
  }
];

const money = (n: number | string) =>
  `₹${Number(n).toLocaleString('en-IN')}`;

const date = (s: string) =>
  new Date(s).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

export default function App() {
  const [events, setEvents] = useState<EventItem[]>(demo);
  const [page, setPage] = useState('Discover');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<EventItem | null>(null);
  const [qty, setQty] = useState(1);
  const [notice, setNotice] = useState('');
  const [token, setToken] = useState(localStorage.getItem('eventora_token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [bookings, setBookings] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [adminForm, setAdminForm] = useState(false);
  const [adminSaving, setAdminSaving] = useState(false);

  const [newEvent, setNewEvent] = useState({
    code: '',
    name: '',
    description: '',
    venue: '',
    category: 'Music',
    date: '',
    price: '',
    totalSeats: ''
  });

  const categories = [
    { name: 'All', icon: Sparkles },
    { name: 'Music', icon: Music2 },
    { name: 'Art', icon: Palette },
    { name: 'Technology', icon: Mic2 },
    { name: 'Lifestyle', icon: Footprints }
  ];

  async function loadEvents() {
    try {
      const data = await request('/events');
      if (Array.isArray(data)) setEvents(data);
    } catch (error) {
      console.error('Unable to load events:', error);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  const filtered = useMemo(() => {
  const result = events.filter(
    e =>
      (category === 'All' ||
        e.category.toLowerCase() === category.toLowerCase()) &&
      `${e.name} ${e.venue} ${e.category}`
        .toLowerCase()
        .includes(query.toLowerCase())
  );

  return result.sort((a, b) => {
    if (sortBy === 'price-low') return Number(a.price) - Number(b.price);
    if (sortBy === 'price-high') return Number(b.price) - Number(a.price);

    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });
}, [events, category, query, sortBy]);
  async function login(register = false) {
    setBusy(true);
    setNotice('');

    try {
      const data = await request(
        `/auth/${register ? 'register' : 'login'}`,
        {
          method: 'POST',
          body: JSON.stringify(
            register ? { name, email, password } : { email, password }
          )
        }
      );

      if (data.token) {
        localStorage.setItem('eventora_token', data.token);
        setToken(data.token);
        setNotice('Welcome back. You are signed in.');
        setPage('Discover');
      } else {
        setNotice('Account created. Please sign in.');
      }
    } catch (error: any) {
      setNotice(error.message + ' — demo browsing is still available.');
    } finally {
      setBusy(false);
    }
  }

  async function loadBookings() {
  try {
    setBookings(await request('/bookings/me'));
  } catch (error: any) {
    setNotice(error.message);
  }
}

  async function book() {
    if (!selected) return;

    if (!token) {
      setNotice('Please sign in before booking an experience.');
      setPage('Sign in');
      return;
    }

    setBusy(true);

    try {
      await request(`/events/${selected.id}/book`, {
        method: 'POST',
        body: JSON.stringify({ tickets: qty })
      });

      setNotice('Booking confirmed successfully!');
      setPage('My Bookings');
      await loadBookings();
      await loadEvents();
    } catch (error: any) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function cancel(id: string) {
    try {
      await request(`/bookings/${id}/cancel`, {
        method: 'POST'
      });

      setNotice('Booking cancelled and seats restored.');
      await loadBookings();
      await loadEvents();
    } catch (error: any) {
      setNotice(error.message);
    }
  }

  async function createEvent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!token) {
      setNotice('Please sign in with your administrator account.');
      return;
    }

    const total = Number(newEvent.totalSeats);

    if (!Number.isInteger(total) || total < 1) {
      setNotice('Please enter a valid total seat count.');
      return;
    }

    setAdminSaving(true);
    setNotice('');

    try {
      await request('/events', {
        method: 'POST',
        body: JSON.stringify({
          code: newEvent.code.trim(),
          name: newEvent.name.trim(),
          description: newEvent.description.trim(),
          venue: newEvent.venue.trim(),
          category: newEvent.category,
          date: new Date(newEvent.date).toISOString(),
          price: Number(newEvent.price),
          totalSeats: total,
          seatsAvailable: total
        })
      });

      setNotice('New event created successfully!');

      setNewEvent({
        code: '',
        name: '',
        description: '',
        venue: '',
        category: 'Music',
        date: '',
        price: '',
        totalSeats: ''
      });

      setAdminForm(false);
      await loadEvents();
    } catch (error: any) {
      setNotice(error.message);
    } finally {
      setAdminSaving(false);
    }
  }
  async function addSeats(eventId: string) {
  const input = window.prompt('How many additional seats do you want to add?');

  if (input === null) return;

  const seats = Number(input);

  if (!Number.isInteger(seats) || seats < 1) {
    setNotice('Please enter a valid positive whole number.');
    return;
  }

  try {
    await request(`/events/${eventId}/add-seats`, {
      method: 'POST',
      body: JSON.stringify({ seats })
    });

    setNotice(`${seats} seats added successfully!`);
    await loadEvents();
  } catch (error: any) {
    setNotice(error.message);
  }
}

  function navigate(p: string) {
    setPage(p);
    setSelected(null);
    setMobileOpen(false);

    if (p === 'My Bookings') loadBookings();
    if (p === 'Admin') loadEvents();
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navigate('Discover')}>
          <span className="brand-mark">e.</span>
          <span>EVENTORA<span className="brand-dot">.</span></span>
        </button>

        <nav className={mobileOpen ? 'nav-links open' : 'nav-links'}>
          {['Discover', 'My Bookings', 'Admin'].map(p => (
            <button
              className={page === p ? 'nav-link active' : 'nav-link'}
              key={p}
              onClick={() => navigate(p)}
            >
              {p}
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <button
            className="icon-button"
            aria-label="Profile"
            onClick={() => navigate(token ? 'My Bookings' : 'Sign in')}
          >
            <UserRound size={18} />
          </button>

          {token ? (
            <button
              className="outline-button"
              onClick={() => {
                localStorage.removeItem('eventora_token');
                setToken('');
                setNotice('Signed out.');
              }}
            >
              Sign out <LogOut size={15} />
            </button>
          ) : (
            <button
              className="lime-button small"
              onClick={() => navigate('Sign in')}
            >
              Sign in <ArrowUpRight size={15} />
            </button>
          )}

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {notice && (
        <div className="notice">
          <CheckCircle2 size={16} />
          {notice}
          <button onClick={() => setNotice('')}>
            <X size={15} />
          </button>
        </div>
      )}

      {page === 'Discover' && (
        <>
          <main>
            <section className="hero">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span className="eyebrow-line" />
                  YOUR NEXT GREAT STORY STARTS HERE
                </div>
                <h1>
                  Make room for
                  <br />
                  <em>the extraordinary.</em>
                </h1>
                <p className="hero-desc">
                  Find the moments worth showing up for. From front-row energy
                  to ideas that move you — your next experience is waiting.
                </p>
                <div className="hero-ctas">
                  <button
                    className="lime-button"
                    onClick={() =>
                      document.getElementById('explore')?.scrollIntoView({
                        behavior: 'smooth'
                      })
                    }
                  >
                    Explore experiences <ArrowUpRight size={17} />
                  </button>
                  <span className="social-proof">
                    <span className="avatar-stack">
                      <i>R</i><i>A</i><i>K</i>
                    </span>
                    <span><b>12k+</b> experiences booked</span>
                  </span>
                </div>
                <div className="hero-stats">
                  <div><b>240+</b><span>Curated events</span></div>
                  <div><b>18</b><span>Cities covered</span></div>
                  <div><b>4.9/5</b><span>Guest happiness</span></div>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-image" />
                <div className="image-shade" />
                <div className="floating-label">
                  <span className="live-dot" /> THIS WEEK'S PICK
                </div>
                <div className="hero-event">
                  <span>LIVE MUSIC · MUMBAI</span>
                  <h3>Feel every<br />frequency.</h3>
                  <button
                    onClick={() => {
                      setSelected(events[0] || demo[0]);
                      setPage('Event Details');
                    }}
                  >
                    Discover the event <ArrowUpRight size={15} />
                  </button>
                </div>
                <div className="hero-index">01 <span /> 04</div>
              </div>
            </section>

            <section className="ticker">
              <span>GOOD PLANS. GREAT STORIES.</span>
              <span>✳</span>
              <span>FIND YOUR PEOPLE.</span>
              <span>✳</span>
              <span>MAKE IT A MOMENT.</span>
              <span>✳</span>
              <span>GOOD PLANS. GREAT STORIES.</span>
            </section>

            <section className="explore-section" id="explore">
              <div className="section-heading">
                <div>
                  <div className="eyebrow">THE EVENT EDIT</div>
                  <h2>Find your <em>kind of thing.</em></h2>
                </div>
                <span className="section-note">
                  A little inspiration goes a long way.
                  <br />
                  Explore what's happening around you.
                </span>
              </div>

              <div className="category-row">
                {categories.map(({ name, icon: Icon }) => (
                  <button
                    key={name}
                    onClick={() => setCategory(name)}
                    className={
                      category === name
                        ? 'category-chip selected'
                        : 'category-chip'
                    }
                  >
                    <Icon size={16} />{name}
                  </button>
                ))}
              </div>

              <div className="search-bar">
                <Search size={19} />
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search events, artists, venues..."
                />
                <span className="search-hint">PRESS ENTER TO EXPLORE</span>
              </div>

              <div className="events-head">
                <div className="sort-control">
  <label htmlFor="event-sort">Sort events:</label>
  <select
    id="event-sort"
    value={sortBy}
    onChange={e => setSortBy(e.target.value)}
  >
    <option value="date">Upcoming first</option>
    <option value="price-low">Price: Low to High</option>
    <option value="price-high">Price: High to Low</option>
  </select>
</div>
                <h3>
                  Curated for you{' '}
                  <span>{filtered.length.toString().padStart(2, '0')}</span>
                </h3>
                <button
                  className="text-link"
                  onClick={() => {
                    setCategory('All');
                    setQuery('');
                  }}
                >
                  Clear filters <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="event-grid">
                {filtered.map((event, i) => (
                  <article
                    className="event-card"
                    key={event.id}
                    onClick={() => {
                      setSelected(event);
                      setQty(1);
                      setPage('Event Details');
                    }}
                  >
                    <div className="event-image-wrap">
                      <img
                        src={event.imageUrl || demo[i % demo.length].imageUrl}
                        alt={event.name}
                      />
                      <span className="event-category">{event.category}</span>
                      <button
                        className="heart-button"
                        onClick={ev => {
                          ev.stopPropagation();
                          setNotice('Added to your saved experiences.');
                        }}
                      >
                        <Heart size={17} />
                      </button>
                    </div>
                    <div className="event-card-body">
                      <div className="event-date">
                        <CalendarDays size={14} />{date(event.date)}
                      </div>
                      <h3>{event.name}</h3>
                      <p><MapPin size={14} />{event.venue}</p>
                      <div className="event-card-bottom">
                        <b>{money(event.price)} <small>/ ticket</small></b>
                        <span>
                          {event.seatsAvailable > 0
                            ? `${event.seatsAvailable} spots left`
                            : 'Sold out'}
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="empty-state">
                  No events match those filters. Try another search.
                </div>
              )}
            </section>

            <section className="manifesto">
              <div className="manifesto-mark">✳</div>
              <div>
                <div className="eyebrow">MORE THAN JUST A TICKET</div>
                <h2>Collect moments.<br /><em>Not things.</em></h2>
              </div>
              <p>
                We believe the best stories happen when you step out, show up
                and experience something new. Consider this your invitation.
              </p>
            </section>
          </main>

          <footer>
            <div className="footer-brand">EVENTORA<span>.</span></div>
            <p>Discover Moments. Book Experiences.</p>
            <span>© 2026 EVENTORA. MADE FOR THE MOMENT.</span>
          </footer>
        </>
      )}

      {page === 'Event Details' && selected && (
        <main className="subpage">
          <button className="back-link" onClick={() => navigate('Discover')}>
            ← Back to discovery
          </button>
          <div className="detail-layout">
            <div>
              <img
                className="detail-image"
                src={selected.imageUrl || demo[0].imageUrl}
                alt={selected.name}
              />
              <div className="eyebrow detail-eyebrow">
                {selected.category} · FEATURED EXPERIENCE
              </div>
              <h1 className="detail-title">{selected.name}</h1>
              <p className="detail-description">{selected.description}</p>
              <div className="detail-facts">
                <span><CalendarDays />{date(selected.date)}</span>
                <span><MapPin />{selected.venue}</span>
                <span><Clock3 />Doors open at event time</span>
              </div>
            </div>

            <aside className="booking-panel">
              <span className="eyebrow">MAKE IT YOURS</span>
              <h3>You're one step<br />from the moment.</h3>
              <div className="price-large">
                {money(selected.price)} <small>/ ticket</small>
              </div>
              <div className="availability">
                {selected.seatsAvailable} tickets available
              </div>
              <div className="qty-control">
                <span>Tickets</span>
                <div>
                  <button onClick={() => setQty(Math.max(1, qty - 1))}>
                    <Minus size={15} />
                  </button>
                  <b>{qty}</b>
                  <button
                    onClick={() =>
                      setQty(Math.min(selected.seatsAvailable, qty + 1))
                    }
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
              <div className="total-row">
                <span>Total</span>
                <b>{money(Number(selected.price) * qty)}</b>
              </div>
              <button
                className="lime-button full"
                disabled={!selected.seatsAvailable || busy}
                onClick={book}
              >
                {busy ? 'Processing...' : 'Continue to booking'}
                <ArrowUpRight size={17} />
              </button>
              <small className="secure-note">
                <ShieldCheck size={14} /> Secure booking · Instant confirmation
              </small>
            </aside>
          </div>
        </main>
      )}

      {page === 'Sign in' && (
        <main className="auth-page">
          <div className="auth-art">
            <div className="eyebrow">YOUR NEXT CHAPTER</div>
            <h1>Life is better<br />when it's <em>lived.</em></h1>
            <p>
              Sign in to keep your plans, tickets and favourite experiences
              all in one place.
            </p>
          </div>

          <div className="auth-card">
            <div className="eyebrow">WELCOME TO EVENTORA</div>
            <h2>Get in the moment.</h2>
            <p>Sign in or create your account to continue.</p>

            <label>
              Full name
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
              />
            </label>

            <label>
              Email address
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                placeholder="you@example.com"
              />
            </label>

            <label>
              Password
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                type="password"
                placeholder="At least 8 characters"
              />
            </label>

            <button
              className="lime-button full"
              disabled={busy || !email || password.length < 8}
              onClick={() => login(false)}
            >
              Sign in <ArrowUpRight size={16} />
            </button>

            <button
              className="text-link centered"
              disabled={busy || !name || !email || password.length < 8}
              onClick={() => login(true)}
            >
              New here? Create an account
            </button>

            <small className="secure-note">
              Demo mode: event discovery works even before connecting the API.
            </small>
          </div>
        </main>
      )}

      {page === 'My Bookings' && (
        <main className="subpage">
          <div className="eyebrow">YOUR EXPERIENCE LOG</div>
          <h1 className="page-title">My <em>bookings.</em></h1>
          <p className="muted">Every ticket is a story waiting to happen.</p>

          <div className="booking-list">
            {bookings.length ? (
              bookings.map(b => (
                <article className="booking-row" key={b.id}>
                  <div className="booking-date">{date(b.event.date)}</div>

                  <div className="booking-info">
                    <h3>{b.event.name}</h3>
                    <p>
                      <MapPin size={14} />
                      {b.event.venue} · {b.quantity} ticket(s)
                    </p>
                    <span>Booked {date(b.bookedAt)}</span>
                    {b.status === 'CONFIRMED' && (
  <div className="digital-ticket">
    <QRCodeSVG
      id={`ticket-qr-${b.id}`}
      value={`EVENTORA-BOOKING-${b.id}`}
      size={110}
      level="M"
    />

    <p>Digital Ticket</p>
    <small>Booking ID: {b.id}</small>

    <button
      className="text-link"
      onClick={() => {
        const svg = document.getElementById(`ticket-qr-${b.id}`);
        if (!svg) return;

        const blob = new Blob(
          [new XMLSerializer().serializeToString(svg)],
          { type: 'image/svg+xml' }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `EVENTORA-Ticket-${b.id}.svg`;
        link.click();
        URL.revokeObjectURL(url);
      }}
    >
      Download Ticket
    </button>
  </div>
)} 
                  </div>

                  <div className="booking-status">
                    <b className={
                      b.status === 'CONFIRMED'
                        ? 'status-confirmed'
                        : 'status-cancelled'
                    }>
                      {b.status}
                    </b>

                    <strong>{money(b.totalPrice)}</strong>

                    {b.status === 'CONFIRMED' &&
                      new Date(b.event.date) > new Date() && (
                        <button
                          className="text-link"
                          onClick={() => cancel(b.id)}
                        >
                          Cancel booking
                        </button>
                      )}
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <Ticket size={32} />
                <h3>Your next story starts here.</h3>
                <p>Sign in and book an experience to see it here.</p>
                <button
                  className="lime-button"
                  onClick={() => navigate('Discover')}
                >
                  Explore events <ArrowUpRight size={15} />
                </button>
              </div>
            )}
          </div>
        </main>
      )}

      {page === 'Admin' && (
        <main className="subpage">
          <div className="eyebrow">CONTROL ROOM</div>
          <h1 className="page-title">Event <em>management.</em></h1>
          <p className="muted">
            Manage your experiences from one place. Admin API access requires
            an ADMIN account.
          </p>

          <div className="admin-toolbar">
            <div><LayoutDashboard /> <b>Events overview</b></div>
            <button
              className="lime-button"
              onClick={() => setAdminForm(!adminForm)}
            >
              <Plus size={16} /> Add event
            </button>
          </div>

          {adminForm && (
            <form className="admin-form" onSubmit={createEvent}>
              <h2>Create New Event</h2>
              <p>Enter the event details below.</p>

              <label>
                Event Code
                <input
                  required
                  minLength={3}
                  maxLength={30}
                  value={newEvent.code}
                  placeholder="EV-MUSIC-05"
                  onChange={e => setNewEvent({...newEvent, code:e.target.value})}
                />
              </label>

              <label>
                Event Name
                <input
                  required
                  minLength={3}
                  value={newEvent.name}
                  onChange={e => setNewEvent({...newEvent, name:e.target.value})}
                />
              </label>

              <label>
                Description
                <textarea
                  required
                  minLength={10}
                  value={newEvent.description}
                  onChange={e => setNewEvent({...newEvent, description:e.target.value})}
                />
              </label>

              <label>
                Venue
                <input
                  required
                  minLength={2}
                  value={newEvent.venue}
                  onChange={e => setNewEvent({...newEvent, venue:e.target.value})}
                />
              </label>

              <label>
                Category
                <select
                  value={newEvent.category}
                  onChange={e => setNewEvent({...newEvent, category:e.target.value})}
                >
                  <option value="Music">Music</option>
                  <option value="Art">Art</option>
                  <option value="Technology">Technology</option>
                  <option value="Lifestyle">Lifestyle</option>
                </select>
              </label>

              <label>
                Date and Time
                <input
                  required
                  type="datetime-local"
                  value={newEvent.date}
                  onChange={e => setNewEvent({...newEvent, date:e.target.value})}
                />
              </label>

              <label>
                Ticket Price (₹)
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={newEvent.price}
                  onChange={e => setNewEvent({...newEvent, price:e.target.value})}
                />
              </label>

              <label>
                Total Seats
                <input
                  required
                  type="number"
                  min="1"
                  step="1"
                  value={newEvent.totalSeats}
                  onChange={e => setNewEvent({...newEvent, totalSeats:e.target.value})}
                />
              </label>

              <div className="admin-actions">
                <button
                  className="lime-button"
                  type="submit"
                  disabled={adminSaving}
                >
                  {adminSaving ? 'Creating...' : 'Create Event'}
                  <ArrowUpRight size={16} />
                </button>

                <button
                  className="outline-button"
                  type="button"
                  onClick={() => setAdminForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="admin-table">
            <div className="table-head">
              <span>EVENT</span>
              <span>DATE</span>
              <span>VENUE</span>
              <span>SEATS</span>
              <span>PRICE</span>
            </div>

            {events.map(event => (
              <div className="table-row" key={event.id}>
                <b>{event.name}</b>
                <span>{date(event.date)}</span>
                <span>{event.venue}</span>
                <span>{event.seatsAvailable}</span>
                <span>{money(event.price)}</span>
                <button
  className="outline-button"
  onClick={() => addSeats(event.id)}
>
  Add Seats
</button>
              </div>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}