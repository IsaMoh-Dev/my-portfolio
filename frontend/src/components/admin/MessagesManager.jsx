import { useState, useEffect } from 'react';
import { Trash2, Mail, MailOpen } from 'lucide-react';
import { getContacts, markContactRead, deleteContact } from '../../services/api';

export default function MessagesManager() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    getContacts()
      .then((res) => setMessages(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleMarkRead = async (id) => {
    await markContactRead(id);
    load();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return;
    await deleteContact(id);
    load();
  };

  if (loading) return <p className="text-gray-500">Loading messages...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-1">Messages</h2>
      <p className="text-gray-500 text-sm mb-6">Contact form submissions from your portfolio.</p>

      <div className="space-y-3">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className={`card p-4 ${!msg.read ? 'border-accent/30' : ''}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {!msg.read && <span className="w-2 h-2 rounded-full bg-accent" />}
                  <span className="font-medium">{msg.name}</span>
                  <span className="text-gray-500 text-sm">&lt;{msg.email}&gt;</span>
                </div>
                <p className="text-sm text-accent mb-2">{msg.subject}</p>
                <p className="text-sm text-gray-400 whitespace-pre-wrap">{msg.message}</p>
                <p className="text-xs text-gray-600 mt-2">
                  {new Date(msg.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-1 shrink-0">
                {!msg.read && (
                  <button type="button" onClick={() => handleMarkRead(msg._id)} className="p-1.5 text-gray-400 hover:text-accent" title="Mark as read">
                    <MailOpen size={15} />
                  </button>
                )}
                <button type="button" onClick={() => handleDelete(msg._id)} className="p-1.5 text-gray-400 hover:text-red-400">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {messages.length === 0 && (
          <div className="card p-8 text-center text-gray-500">
            <Mail size={32} className="mx-auto mb-2 opacity-40" />
            No messages yet.
          </div>
        )}
      </div>
    </div>
  );
}
