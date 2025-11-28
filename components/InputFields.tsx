import React from 'react';

interface TextAreaProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onFocus: () => void;
  placeholder?: string;
  rows?: number;
}

interface TextInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus: () => void;
  placeholder?: string;
  type?: string;
}

interface SelectProps {
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    onFocus: () => void;
    options: { value: string; label: string }[];
}

export const FormTextArea: React.FC<TextAreaProps> = ({ label, value, onChange, onFocus, placeholder, rows = 4 }) => (
  <div className="mb-4">
    <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
    <textarea
      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm placeholder:text-slate-400"
      value={value}
      onChange={onChange}
      onFocus={onFocus}
      placeholder={placeholder}
      rows={rows}
    />
  </div>
);

export const FormInput: React.FC<TextInputProps> = ({ label, value, onChange, onFocus, placeholder, type = "text" }) => (
  <div className="mb-4">
    <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
    <input
      type={type}
      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm placeholder:text-slate-400"
      value={value}
      onChange={onChange}
      onFocus={onFocus}
      placeholder={placeholder}
    />
  </div>
);

export const FormSelect: React.FC<SelectProps> = ({ label, value, onChange, onFocus, options }) => (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
      <select
        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
        value={value}
        onChange={onChange}
        onFocus={onFocus}
      >
        {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );