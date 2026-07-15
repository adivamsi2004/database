import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Eye, Edit2, Trash2, Smartphone, FileSpreadsheet, Check } from "lucide-react";

interface Contact {
  id: string;
  name: string;
  phone: string;
  tag: "Friend" | "Work" | "Family";
}

export default function CrudOperations() {
  const [activeTab, setActiveTab] = useState<"C" | "R" | "U" | "D">("C");
  const [contacts, setContacts] = useState<Contact[]>([
    { id: "1", name: "Sarah Connor", phone: "+1 (555) 019-2831", tag: "Work" },
    { id: "2", name: "Miles Dyson", phone: "+1 (555) 048-1920", tag: "Family" },
    { id: "3", name: "John Connor", phone: "+1 (555) 012-9904", tag: "Friend" },
  ]);

  // For form actions
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newTag, setNewTag] = useState<"Friend" | "Work" | "Family">("Friend");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPhone, setEditPhone] = useState("");

  const [dbCommand, setDbCommand] = useState<string>("INSERT INTO contacts (name, phone, tag) VALUES ('Jane Doe', '555-1234', 'Friend');");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone) return;

    const newContact: Contact = {
      id: Date.now().toString(),
      name: newName,
      phone: newPhone,
      tag: newTag,
    };

    setContacts((prev) => [...prev, newContact]);
    setDbCommand(`INSERT INTO contacts (id, name, phone, tag) \nVALUES ('${newContact.id.slice(-4)}', '${newName}', '${newPhone}', '${newTag}');`);
    setNewName("");
    setNewPhone("");
    setActiveTab("C"); // highlight Create
  };

  const handleRead = (id: string) => {
    const contact = contacts.find((c) => c.id === id);
    if (contact) {
      setDbCommand(`SELECT * FROM contacts \nWHERE id = '${contact.id.slice(-4)}'; \n\n-- Output:\n-- Name: ${contact.name}\n-- Phone: ${contact.phone}`);
      setActiveTab("R");
    }
  };

  const startUpdate = (contact: Contact) => {
    setEditingId(contact.id);
    setEditPhone(contact.phone);
    setActiveTab("U");
  };

  const saveUpdate = (id: string) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, phone: editPhone } : c))
    );
    const updated = contacts.find((c) => c.id === id);
    setDbCommand(`UPDATE contacts \nSET phone = '${editPhone}' \nWHERE id = '${id.slice(-4)}';`);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    const contact = contacts.find((c) => c.id === id);
    setContacts((prev) => prev.filter((c) => c.id !== id));
    setDbCommand(`DELETE FROM contacts \nWHERE id = '${id.slice(-4)}';`);
    setActiveTab("D");
  };

  const crudDefinitions = {
    C: {
      title: "Create (INSERT)",
      icon: Plus,
      color: "from-emerald-400 to-green-500",
      bgClass: "bg-emerald-500/10 text-emerald-400 border-emerald-800/30",
      description: "Adds a new record to the database catalog. Equivalent to appending a brand new row to a spreadsheet file.",
      analogy: "Creating a brand new contact profile for a new friend in your phone's contact book.",
    },
    R: {
      title: "Read (SELECT)",
      icon: Eye,
      color: "from-blue-400 to-indigo-500",
      bgClass: "bg-blue-500/10 text-blue-400 border-blue-800/30",
      description: "Queries and retrieves existing data so you can view it. It doesn't modify the data, only reads it.",
      analogy: "Opening your contact list and tapping a friend's name to view their phone number.",
    },
    U: {
      title: "Update (UPDATE)",
      icon: Edit2,
      color: "from-amber-400 to-orange-500",
      bgClass: "bg-amber-500/10 text-amber-400 border-amber-800/30",
      description: "Modifies fields inside an existing record. Replaces outdated values with newer values.",
      analogy: "Updating a contact's phone number after they buy a new SIM card.",
    },
    D: {
      title: "Delete (DELETE)",
      icon: Trash2,
      color: "from-rose-400 to-red-500",
      bgClass: "bg-rose-500/10 text-rose-400 border-rose-800/30",
      description: "Removes a record from the database storage permanently. Erases the row and frees up space.",
      analogy: "Deleting a phone contact of a business that went out of business.",
    },
  };

  return (
    <section id="crud" className="py-20 px-4 md:px-8 bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-emerald-400 font-semibold uppercase tracking-wider">
            Concept #3
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display mt-2 mb-4">
            CRUD Operations
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Every app you use—Instagram, Spotify, or Netflix—is basically a fancy skin layered on top of four primary database interactions: <strong>Create</strong>, <strong>Read</strong>, <strong>Update</strong>, and <strong>Delete</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: CRUD Wheel Segment Selection */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-bold text-white font-display mb-4">
              Select an Operation:
            </h3>

            {/* Circular or Vertical Accordion Selector */}
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(crudDefinitions) as Array<"C" | "R" | "U" | "D">).map((key) => {
                const def = crudDefinitions[key];
                const isActive = activeTab === key;
                const Icon = def.icon;

                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden cursor-pointer ${
                      isActive
                        ? `border-emerald-500 bg-slate-950 text-white shadow-lg shadow-emerald-500/5`
                        : "border-slate-800/80 bg-slate-950/40 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute top-0 right-0 w-8 h-8 bg-emerald-500/10 rounded-bl-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-emerald-400 absolute top-1 right-1" />
                      </div>
                    )}
                    <div className="flex items-center gap-2.5">
                      <span className={`p-2 rounded-lg bg-slate-900 border ${
                        isActive ? "text-emerald-400 border-emerald-950" : "text-slate-500 border-slate-800"
                      }`}>
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="font-mono font-bold text-sm">{key}</span>
                    </div>
                    <div className="mt-3 font-display font-medium text-xs text-slate-200">
                      {def.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected segment explanation card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4"
              >
                <div>
                  <h4 className="text-sm font-mono text-emerald-400 uppercase tracking-wider">
                    How it works
                  </h4>
                  <p className="text-slate-300 text-xs md:text-sm mt-1 leading-relaxed">
                    {crudDefinitions[activeTab].description}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-emerald-400" />
                    Phone Analogy:
                  </h4>
                  <p className="text-slate-300 text-xs italic leading-relaxed">
                    "{crudDefinitions[activeTab].analogy}"
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Live Interactive Phone Contacts database sandbox */}
          <div className="lg:col-span-7 bg-slate-950 rounded-2xl border border-slate-800/80 p-6 md:p-8 shadow-2xl relative">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-400 to-green-500" />
            
            <div className="flex justify-between items-center mb-6">
              <div>
                <h4 className="text-base font-bold text-white font-display flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-emerald-400" />
                  Live Phone Contacts Simulator
                </h4>
                <p className="text-xs text-slate-400">
                  Perform CRUD actions on the contact database inside this virtual smartphone database.
                </p>
              </div>
              <div className="px-2.5 py-1 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-800/50 text-[10px] font-mono shrink-0">
                contacts_table
              </div>
            </div>

            {/* Combined View */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Phone Contacts UI */}
              <div className="border border-slate-800 rounded-2xl bg-slate-900/40 p-4 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                    My Address Book
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {contacts.length} Records
                  </span>
                </div>

                {/* Contacts list */}
                <div className="space-y-2 max-h-[220px] overflow-y-auto">
                  {contacts.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-500">
                      Empty book. Create contacts!
                    </div>
                  ) : (
                    contacts.map((contact) => (
                      <div
                        key={contact.id}
                        className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 flex items-center justify-between gap-3 group"
                      >
                        <div className="min-w-0" onClick={() => handleRead(contact.id)}>
                          <div className="flex items-center gap-1.5">
                            <span className="font-medium text-xs text-white truncate cursor-pointer hover:underline">
                              {contact.name}
                            </span>
                            <span className="text-[9px] font-mono px-1 py-0.2 bg-slate-900 border border-slate-800 text-slate-400 rounded">
                              {contact.tag}
                            </span>
                          </div>
                          {editingId === contact.id ? (
                            <div className="flex items-center gap-1.5 mt-1.5">
                              <input
                                type="text"
                                value={editPhone}
                                onChange={(e) => setEditPhone(e.target.value)}
                                className="text-xs bg-slate-900 border border-slate-700 px-1.5 py-0.5 rounded text-white focus:outline-none focus:border-emerald-500"
                              />
                              <button
                                onClick={() => saveUpdate(contact.id)}
                                className="px-1.5 py-0.5 bg-emerald-500 text-slate-950 text-[10px] font-bold rounded hover:bg-emerald-400 cursor-pointer"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] text-slate-400 block font-mono">
                              {contact.phone}
                            </span>
                          )}
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-1 shrink-0">
                          <button
                            onClick={() => handleRead(contact.id)}
                            title="Read Detail (SELECT)"
                            className="p-1 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-blue-400 cursor-pointer"
                          >
                            <Eye className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => startUpdate(contact)}
                            title="Update (UPDATE)"
                            className="p-1 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-amber-400 cursor-pointer"
                          >
                            <Edit2 className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => handleDelete(contact.id)}
                            title="Delete (DELETE)"
                            className="p-1 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Micro form to create contact */}
                <form onSubmit={handleCreate} className="border-t border-slate-800 pt-3 space-y-2">
                  <div className="grid grid-cols-2 gap-1.5">
                    <input
                      type="text"
                      placeholder="Name"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="text-xs bg-slate-950 border border-slate-800 rounded p-1.5 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                    />
                    <input
                      type="text"
                      placeholder="Phone (e.g. 555-012)"
                      required
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      className="text-xs bg-slate-950 border border-slate-800 rounded p-1.5 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="flex gap-1.5 items-center">
                    <select
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value as any)}
                      className="text-[11px] bg-slate-950 border border-slate-800 rounded px-1 py-1 text-slate-300 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Friend">Friend</option>
                      <option value="Work">Work</option>
                      <option value="Family">Family</option>
                    </select>
                    <button
                      type="submit"
                      className="flex-1 py-1 bg-emerald-500 text-slate-950 text-[11px] font-bold rounded hover:bg-emerald-400 flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Contact (Create)
                    </button>
                  </div>
                </form>
              </div>

              {/* Behind the scenes SQL Database Commands */}
              <div className="flex flex-col justify-between">
                <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 font-mono text-xs text-slate-400 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2 mb-3 flex justify-between items-center">
                      <span className="flex items-center gap-1">
                        <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" />
                        SQL QUERY CONSOLE
                      </span>
                      <span className="text-emerald-400 font-bold">DATABASE</span>
                    </div>
                    <pre className="text-[11px] leading-relaxed text-slate-300 overflow-x-auto whitespace-pre-wrap">
                      {dbCommand}
                    </pre>
                  </div>

                  <div className="text-[10px] text-slate-500 pt-3 border-t border-slate-800 mt-4 leading-relaxed">
                    <strong>Under the Hood:</strong> Clicking actions triggers raw SQL strings like the code above. The database engine parses this text to execute write/read operations on disk instantly.
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
