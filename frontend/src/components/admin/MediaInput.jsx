import { useState, useRef } from 'react';
import { Upload, Link2, Loader2 } from 'lucide-react';
import { uploadMedia } from '../../services/api';

/**
 * Combined URL + upload input. If the server has Cloudinary configured,
 * admins can upload a file directly; otherwise it stays a plain URL field.
 */
export default function MediaInput({ id, label, value, onChange, accept = 'image/*', hint }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef(null);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const res = await uploadMedia(file);
      onChange(res.data.url);
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-sm text-gray-400 mb-1">{label}</label>
      )}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Link2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
          <input
            id={id}
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste a URL or upload a file"
            className="input-field pl-8"
          />
        </div>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="btn-outline text-sm py-2 px-3 shrink-0"
          title="Upload a file"
        >
          {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={handleUpload}
        />
      </div>
      {hint && <p className="text-xs text-gray-600 mt-1">{hint}</p>}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}
