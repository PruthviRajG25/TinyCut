'use client';

import { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, User, HelpCircle } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-16 space-y-10 bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-700 dark:text-slate-300 transition-colors duration-200">
      
      {/* Page Title */}
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Contact Us</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">
          Have questions, suggestions, or need help? Reach out to our technical support team.
        </p>
      </div>

      {/* Contact card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-3xl shadow-xl dark:shadow-2xl relative overflow-hidden">
        {/* Glow */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        {success && (
          <div className="p-4 mb-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-650 dark:text-emerald-400 rounded-2xl text-xs flex items-center space-x-2 animate-fadeIn">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Thank you for your message! Our team will get back to you shortly.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1 text-left">
              <label htmlFor="name" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Full Name</label>
              <div className="relative flex items-center">
                <User className="absolute left-3.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Ram Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-10 pr-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-1 text-left">
              <label htmlFor="email" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email Address</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-10 pr-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1 text-left">
            <label htmlFor="subject" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Subject</label>
            <div className="relative flex items-center">
              <HelpCircle className="absolute left-3.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
              <input
                id="subject"
                type="text"
                required
                placeholder="How can we help you?"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-10 pr-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition"
              />
            </div>
          </div>

          <div className="space-y-1 text-left">
            <label htmlFor="message" className="text-xs font-semibold text-slate-500 dark:text-slate-400">Message</label>
            <div className="relative flex items-start">
              <MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
              <textarea
                id="message"
                required
                rows="5"
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-10 pr-4 py-3 text-slate-900 dark:text-white text-sm outline-none transition resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-550 disabled:bg-indigo-600/50 text-white font-semibold py-3.5 rounded-xl cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition transform flex items-center justify-center space-x-2 text-sm shadow-lg shadow-indigo-500/15"
          >
            {loading ? (
              <span>Sending...</span>
            ) : (
              <>
                <span>Send Message</span>
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}
