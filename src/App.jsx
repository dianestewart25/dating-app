import { useState, useEffect, useRef } from "react";
import React from "react";

const DEFAULT_DATA = {
  myName: "Alex",
  lastUpdated: "March 2026",
  people: [
    {
      id: 1,
      name: "Jamie",
      status: "current",
      photo: "👩",
      howWeMet: "We met at a coffee shop in January — she was reading my favorite book!",
      occupation: "Graphic designer",
      datingSince: "January 2026",
      metFamily: false,
      metFriends: true,
      milestones: ["First date: January 15", "Met friends: February 2026"],
      funFacts: "Loves hiking, has a golden retriever named Biscuit",
      notes: "Things are going really well! We're taking it slow but I really like her.",
    },
  ],
  glossary: [
    { term: "Talking", def: "Getting to know someone, usually texting or a few dates — not yet official." },
    { term: "Dating", def: "Going on regular dates, starting to get to know each other better." },
    { term: "Exclusive", def: "Only seeing each other — not dating anyone else." },
    { term: "Matched", def: "Both people liked each other on a dating app." },
  ],
};

const STATUS_LABELS = {
  current: { label: "Currently Dating 💕", color: "#e8f5e9", border: "#4caf50", text: "#2e7d32" },
  past: { label: "Past", color: "#f5f5f5", border: "#9e9e9e", text: "#616161" },
  talking: { label: "Talking / Early Stages 💬", color: "#fff8e1", border: "#ffb300", text: "#e65100" },
};

function useStorage(key, defaultVal) {
  const [val, setVal] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultVal;
    } catch { return defaultVal; }
  });
  const save = (v) => {
    setVal(v);
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  };
  return [val, save];
}

// ── DAD VIEW ──────────────────────────────────────────────────────────────────
function DadView({ data, onSwitch }) {
  const current = data.people.filter(p => p.status === "current" || p.status === "talking");
  const past = data.people.filter(p => p.status === "past");
  const [openId, setOpenId] = useState(null);
  const [showGlossary, setShowGlossary] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#fdf6ee", fontFamily: "'Georgia', serif" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #c8102e 0%, #9b0020 100%)",
        padding: "32px 24px 28px",
        textAlign: "center",
        position: "relative",
      }}>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>
          A Personal Update From
        </div>
        <div style={{ fontSize: 38, color: "#fff", fontWeight: "bold", marginBottom: 4 }}>
          {data.myName}'s Dating Life 💌
        </div>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.65)" }}>
          Last updated: {data.lastUpdated}
        </div>
        <button onClick={onSwitch} style={{
          position: "absolute", top: 16, right: 16,
          background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)",
          color: "#fff", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12
        }}>Edit ✏️</button>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "24px 16px" }}>

        {/* Active */}
        {current.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 13, letterSpacing: 3, textTransform: "uppercase", color: "#9b0020", marginBottom: 16 }}>
              Right Now
            </h2>
            {current.map(p => (
              <PersonCard key={p.id} person={p} openId={openId} setOpenId={setOpenId} />
            ))}
          </section>
        )}

        {current.length === 0 && (
          <div style={{ background: "#fff", borderRadius: 16, padding: 28, textAlign: "center", marginBottom: 32, border: "1px solid #f0e6d8" }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🌱</div>
            <div style={{ fontSize: 20, color: "#5d4037", fontWeight: "bold" }}>Not dating anyone right now</div>
            <div style={{ color: "#8d6e63", marginTop: 6 }}>But stay tuned — updates will appear here!</div>
          </div>
        )}

        {/* Past */}
        {past.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 13, letterSpacing: 3, textTransform: "uppercase", color: "#9e9e9e", marginBottom: 16 }}>
              People From the Past
            </h2>
            {past.map(p => (
              <PersonCard key={p.id} person={p} openId={openId} setOpenId={setOpenId} />
            ))}
          </section>
        )}

        {/* Glossary */}
        <section style={{ marginBottom: 32 }}>
          <button onClick={() => setShowGlossary(!showGlossary)} style={{
            background: "#fff", border: "1px solid #f0e6d8", borderRadius: 12,
            padding: "14px 20px", width: "100%", textAlign: "left", cursor: "pointer",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            fontFamily: "Georgia, serif", fontSize: 16, color: "#5d4037"
          }}>
            <span>📖 Dating Lingo — What Does It All Mean?</span>
            <span>{showGlossary ? "▲" : "▼"}</span>
          </button>
          {showGlossary && (
            <div style={{ background: "#fff", borderRadius: "0 0 12px 12px", border: "1px solid #f0e6d8", borderTop: "none", padding: "16px 20px" }}>
              {data.glossary.map((g, i) => (
                <div key={i} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: i < data.glossary.length - 1 ? "1px solid #f5ebe0" : "none" }}>
                  <span style={{ fontWeight: "bold", color: "#9b0020" }}>{g.term}: </span>
                  <span style={{ color: "#5d4037" }}>{g.def}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <div style={{ textAlign: "center", color: "#bcaaa4", fontSize: 13, paddingBottom: 32 }}>
          Made with ❤️ to keep you in the loop
        </div>
      </div>
    </div>
  );
}

function PhotoDisplay({ photo, size = 64 }) {
  const isEmoji = photo && !photo.startsWith("data:");
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.2,
      overflow: "hidden", flexShrink: 0,
      background: "#f5ebe0", display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.6, border: "2px solid rgba(0,0,0,0.06)"
    }}>
      {isEmoji
        ? <span>{photo || "😊"}</span>
        : photo
          ? <img src={photo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : <span>😊</span>
      }
    </div>
  );
}

function PhotoDropZone({ value, onChange }) {
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => onChange(e.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 12, color: "#9e9e9e", letterSpacing: 1, display: "block", marginBottom: 8 }}>PHOTO</label>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <PhotoDisplay photo={value} size={72} />
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
          onClick={() => fileRef.current.click()}
          style={{
            flex: 1, border: `2px dashed ${dragging ? "#c8102e" : "#e0d6cc"}`,
            borderRadius: 12, padding: "20px 16px", textAlign: "center", cursor: "pointer",
            background: dragging ? "#fff0f0" : "#fdf6ee",
            transition: "all 0.15s",
          }}
        >
          <div style={{ fontSize: 28, marginBottom: 4 }}>📷</div>
          <div style={{ fontSize: 14, color: "#9e9e9e" }}>Drop a photo here or <span style={{ color: "#c8102e", textDecoration: "underline" }}>click to browse</span></div>
          <div style={{ fontSize: 12, color: "#bcaaa4", marginTop: 4 }}>JPG, PNG supported</div>
        </div>
        <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }}
          onChange={e => handleFile(e.target.files[0])} />
      </div>
      {value && value.startsWith("data:") && (
        <button onClick={() => onChange("😊")} style={{
          marginTop: 8, background: "#fff0f0", border: "1px solid #ffcdd2", borderRadius: 8,
          padding: "5px 12px", cursor: "pointer", color: "#c62828", fontSize: 13
        }}>Remove photo</button>
      )}
    </div>
  );
}

function PersonCard({ person: p, openId, setOpenId }) {
  const isOpen = openId === p.id;
  const s = STATUS_LABELS[p.status] || STATUS_LABELS.past;

  return (
    <div style={{
      background: "#fff", borderRadius: 16, marginBottom: 16,
      border: `1px solid ${s.border}`, overflow: "hidden",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      transition: "box-shadow 0.2s",
    }}>
      {/* Summary row */}
      <div
        onClick={() => setOpenId(isOpen ? null : p.id)}
        style={{
          display: "flex", alignItems: "center", padding: "20px 20px",
          cursor: "pointer", gap: 16, background: s.color,
        }}
      >
        <PhotoDisplay photo={p.photo} size={64} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 22, fontWeight: "bold", color: "#3e2723" }}>{p.name}</div>
          <div style={{ fontSize: 13, color: s.text, marginTop: 2 }}>
            <span style={{ background: s.border + "22", border: `1px solid ${s.border}`, borderRadius: 20, padding: "2px 10px" }}>
              {s.label}
            </span>
          </div>
          {p.datingSince && (
            <div style={{ fontSize: 13, color: "#8d6e63", marginTop: 6 }}>
              📅 Since {p.datingSince}
            </div>
          )}
        </div>
        <div style={{ color: "#bcaaa4", fontSize: 22 }}>{isOpen ? "▲" : "▼"}</div>
      </div>

      {/* Expanded details */}
      {isOpen && (
        <div style={{ padding: "20px 20px", borderTop: `1px solid ${s.border}44` }}>
          <Row icon="💼" label="What they do" value={p.occupation} />
          <Row icon="💬" label="How we met" value={p.howWeMet} />
          <Row icon="🤝" label="Met the family?" value={p.metFamily ? "Yes!" : "Not yet"} />
          <Row icon="👋" label="Met friends?" value={p.metFriends ? "Yes!" : "Not yet"} />
          {p.funFacts && <Row icon="✨" label="Fun facts" value={p.funFacts} />}
          {p.milestones?.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 13, color: "#9e9e9e", marginBottom: 6 }}>🏅 Milestones</div>
              {p.milestones.map((m, i) => (
                <div key={i} style={{ fontSize: 15, color: "#5d4037", marginBottom: 3, paddingLeft: 8 }}>• {m}</div>
              ))}
            </div>
          )}
          {p.notes && (
            <div style={{ marginTop: 16, background: "#fff8f0", borderRadius: 10, padding: 14, border: "1px solid #ffe0b2" }}>
              <div style={{ fontSize: 12, color: "#9e9e9e", marginBottom: 4 }}>📝 A note from me</div>
              <div style={{ fontSize: 15, color: "#5d4037", fontStyle: "italic" }}>"{p.notes}"</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Row({ icon, label, value }) {
  if (!value) return null;
  return (
    <div style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
      <span style={{ fontSize: 18, minWidth: 26 }}>{icon}</span>
      <div>
        <div style={{ fontSize: 12, color: "#9e9e9e", textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
        <div style={{ fontSize: 16, color: "#4e342e" }}>{value}</div>
      </div>
    </div>
  );
}

// ── ADMIN VIEW ────────────────────────────────────────────────────────────────
function AdminView({ data, setData, onSwitch }) {
  const [tab, setTab] = useState("people");
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState(null);

  const newPerson = () => ({
    id: Date.now(), name: "", status: "talking", photo: "😊",
    howWeMet: "", occupation: "", datingSince: "", metFamily: false,
    metFriends: false, milestones: [], funFacts: "", notes: "",
  });

  const startEdit = (p) => { setEditing(p.id); setDraft({ ...p, milestones: [...(p.milestones || [])] }); };
  const startNew = () => { const p = newPerson(); setEditing(p.id); setDraft(p); };

  const savePerson = () => {
    const exists = data.people.find(p => p.id === draft.id);
    const people = exists
      ? data.people.map(p => p.id === draft.id ? draft : p)
      : [...data.people, draft];
    setData({ ...data, people, lastUpdated: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }) });
    setEditing(null); setDraft(null);
  };

  const deletePerson = (id) => {
    if (confirm("Remove this person?")) {
      setData({ ...data, people: data.people.filter(p => p.id !== id) });
      if (editing === id) { setEditing(null); setDraft(null); }
    }
  };

  const updateGlossary = (i, field, val) => {
    const g = [...data.glossary];
    g[i] = { ...g[i], [field]: val };
    setData({ ...data, glossary: g });
  };

  const inp = (style) => ({
    fontFamily: "Georgia, serif", fontSize: 15, padding: "10px 12px",
    border: "1px solid #e0d6cc", borderRadius: 8, width: "100%",
    boxSizing: "border-box", background: "#fdf6ee", color: "#3e2723", ...style
  });

  return (
    <div style={{ minHeight: "100vh", background: "#fdf6ee", fontFamily: "Georgia, serif" }}>
      <div style={{ background: "#3e2723", padding: "24px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Admin Panel</div>
          <div style={{ color: "#fff", fontSize: 22, fontWeight: "bold" }}>Update Your App</div>
        </div>
        <button onClick={onSwitch} style={{
          background: "#c8102e", border: "none", color: "#fff", borderRadius: 10,
          padding: "10px 18px", cursor: "pointer", fontSize: 14, fontFamily: "Georgia, serif"
        }}>👴 Dad's View</button>
      </div>

      {/* My name / meta */}
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "20px 16px 0" }}>
        <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #e0d6cc", marginBottom: 20, display: "flex", gap: 16, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 160 }}>
            <label style={{ fontSize: 12, color: "#9e9e9e", letterSpacing: 1 }}>YOUR NAME</label>
            <input value={data.myName} onChange={e => setData({ ...data, myName: e.target.value })}
              style={inp({ marginTop: 4 })} />
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {["people", "glossary"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "10px 20px", borderRadius: 10, border: "none", cursor: "pointer",
              fontFamily: "Georgia, serif", fontSize: 15,
              background: tab === t ? "#c8102e" : "#fff",
              color: tab === t ? "#fff" : "#5d4037",
              border: "1px solid " + (tab === t ? "#c8102e" : "#e0d6cc"),
            }}>{t === "people" ? "💕 People" : "📖 Glossary"}</button>
          ))}
        </div>

        {tab === "people" && (
          <div>
            {/* Person list */}
            {data.people.map(p => (
              <div key={p.id} style={{
                background: "#fff", borderRadius: 12, padding: "14px 16px", marginBottom: 10,
                border: "1px solid #e0d6cc", display: "flex", alignItems: "center", gap: 12
              }}>
                <PhotoDisplay photo={p.photo} size={48} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: "bold", fontSize: 18, color: "#3e2723" }}>{p.name || "(no name)"}</div>
                  <div style={{ fontSize: 13, color: "#9e9e9e" }}>{STATUS_LABELS[p.status]?.label}</div>
                </div>
                <button onClick={() => startEdit(p)} style={{
                  background: "#fff8f0", border: "1px solid #e0d6cc", borderRadius: 8,
                  padding: "6px 14px", cursor: "pointer", color: "#5d4037", fontSize: 14
                }}>Edit</button>
                <button onClick={() => deletePerson(p.id)} style={{
                  background: "#fff0f0", border: "1px solid #ffcdd2", borderRadius: 8,
                  padding: "6px 10px", cursor: "pointer", color: "#c62828", fontSize: 14
                }}>✕</button>
              </div>
            ))}
            <button onClick={startNew} style={{
              width: "100%", padding: "14px", borderRadius: 12, border: "2px dashed #e0d6cc",
              background: "transparent", cursor: "pointer", color: "#9e9e9e", fontSize: 16,
              fontFamily: "Georgia, serif", marginBottom: 24
            }}>＋ Add Someone New</button>

            {/* Edit form */}
            {editing && draft && (
              <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "2px solid #c8102e", marginBottom: 24 }}>
                <div style={{ fontSize: 18, fontWeight: "bold", color: "#9b0020", marginBottom: 20 }}>
                  {data.people.find(p => p.id === draft.id) ? `Editing: ${draft.name || "..."}` : "Adding New Person"}
                </div>

                <PhotoDropZone value={draft.photo} onChange={photo => setDraft({ ...draft, photo })} />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, color: "#9e9e9e" }}>NAME</label>
                    <input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} style={inp({ marginTop: 4 })} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: "#9e9e9e" }}>STATUS</label>
                    <select value={draft.status} onChange={e => setDraft({ ...draft, status: e.target.value })} style={inp({ marginTop: 4 })}>
                      <option value="talking">Talking / Early Stages</option>
                      <option value="current">Currently Dating</option>
                      <option value="past">Past</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: "#9e9e9e" }}>OCCUPATION</label>
                    <input value={draft.occupation} onChange={e => setDraft({ ...draft, occupation: e.target.value })} style={inp({ marginTop: 4 })} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: "#9e9e9e" }}>DATING SINCE</label>
                    <input value={draft.datingSince} onChange={e => setDraft({ ...draft, datingSince: e.target.value })} style={inp({ marginTop: 4 })} placeholder="e.g. January 2026" />
                  </div>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 12, color: "#9e9e9e" }}>HOW WE MET</label>
                  <textarea value={draft.howWeMet} onChange={e => setDraft({ ...draft, howWeMet: e.target.value })}
                    rows={2} style={inp({ marginTop: 4, resize: "vertical" })} />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 12, color: "#9e9e9e" }}>FUN FACTS</label>
                  <textarea value={draft.funFacts} onChange={e => setDraft({ ...draft, funFacts: e.target.value })}
                    rows={2} style={inp({ marginTop: 4, resize: "vertical" })} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, color: "#9e9e9e" }}>PERSONAL NOTE TO DAD</label>
                  <textarea value={draft.notes} onChange={e => setDraft({ ...draft, notes: e.target.value })}
                    rows={3} style={inp({ marginTop: 4, resize: "vertical" })} placeholder="Share how you feel, any context for Dad..." />
                </div>

                <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                  {[["metFamily", "👨‍👩‍👧 Met Family?"], ["metFriends", "👋 Met Friends?"]].map(([key, label]) => (
                    <button key={key} onClick={() => setDraft({ ...draft, [key]: !draft[key] })} style={{
                      padding: "10px 16px", borderRadius: 10, cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 14,
                      background: draft[key] ? "#e8f5e9" : "#fff", border: `1px solid ${draft[key] ? "#4caf50" : "#e0d6cc"}`,
                      color: draft[key] ? "#2e7d32" : "#9e9e9e"
                    }}>{label}: {draft[key] ? "Yes ✓" : "No"}</button>
                  ))}
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12, color: "#9e9e9e" }}>MILESTONES</label>
                  {draft.milestones.map((m, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, marginTop: 6 }}>
                      <input value={m} onChange={e => {
                        const ms = [...draft.milestones]; ms[i] = e.target.value;
                        setDraft({ ...draft, milestones: ms });
                      }} style={inp({ flex: 1 })} placeholder="e.g. First date: Jan 15" />
                      <button onClick={() => setDraft({ ...draft, milestones: draft.milestones.filter((_, j) => j !== i) })}
                        style={{ background: "#fff0f0", border: "1px solid #ffcdd2", borderRadius: 8, padding: "0 12px", cursor: "pointer", color: "#c62828" }}>✕</button>
                    </div>
                  ))}
                  <button onClick={() => setDraft({ ...draft, milestones: [...draft.milestones, ""] })} style={{
                    marginTop: 8, background: "#fff8f0", border: "1px dashed #e0d6cc", borderRadius: 8,
                    padding: "8px 14px", cursor: "pointer", color: "#9e9e9e", fontSize: 14
                  }}>＋ Add milestone</button>
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={savePerson} style={{
                    flex: 1, background: "#c8102e", border: "none", color: "#fff", borderRadius: 10,
                    padding: "12px", cursor: "pointer", fontSize: 16, fontFamily: "Georgia, serif"
                  }}>Save Changes</button>
                  <button onClick={() => { setEditing(null); setDraft(null); }} style={{
                    background: "#fff", border: "1px solid #e0d6cc", borderRadius: 10, padding: "12px 20px",
                    cursor: "pointer", color: "#9e9e9e", fontFamily: "Georgia, serif", fontSize: 16
                  }}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "glossary" && (
          <div style={{ marginBottom: 24 }}>
            {data.glossary.map((g, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 16, marginBottom: 10, border: "1px solid #e0d6cc" }}>
                <input value={g.term} onChange={e => updateGlossary(i, "term", e.target.value)}
                  style={inp({ fontWeight: "bold", color: "#9b0020", marginBottom: 8 })} placeholder="Term" />
                <textarea value={g.def} onChange={e => updateGlossary(i, "def", e.target.value)}
                  rows={2} style={inp({ resize: "vertical" })} placeholder="Definition..." />
                <button onClick={() => {
                  const g2 = data.glossary.filter((_, j) => j !== i);
                  setData({ ...data, glossary: g2 });
                }} style={{ marginTop: 8, background: "#fff0f0", border: "1px solid #ffcdd2", borderRadius: 8, padding: "6px 12px", cursor: "pointer", color: "#c62828", fontSize: 13 }}>
                  Remove
                </button>
              </div>
            ))}
            <button onClick={() => setData({ ...data, glossary: [...data.glossary, { term: "", def: "" }] })} style={{
              width: "100%", padding: "14px", borderRadius: 12, border: "2px dashed #e0d6cc",
              background: "transparent", cursor: "pointer", color: "#9e9e9e", fontSize: 16,
              fontFamily: "Georgia, serif", marginBottom: 24
            }}>＋ Add Term</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [data, setData] = useStorage("dating-app-data", DEFAULT_DATA);
  const [view, setView] = useState("dad");

  return view === "dad"
    ? <DadView data={data} onSwitch={() => setView("admin")} />
    : <AdminView data={data} setData={setData} onSwitch={() => setView("dad")} />;
}
