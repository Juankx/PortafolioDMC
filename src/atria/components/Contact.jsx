import { useState } from 'react';
import { Send } from 'lucide-react';
import { Button } from './ui/button';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contacto Estudio Atria:', form);
    setForm({ name: '', email: '', message: '' });
    alert('¡Mensaje enviado! Revisa la consola para ver los datos.');
  };

  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">Contáctanos</h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            ¿Tienes un proyecto en mente? Completa el formulario y nos pondremos en contacto contigo.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6 bg-sky-50 rounded-xl p-8 shadow-lg border border-sky-100">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Nombre completo
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-sky-200 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-colors bg-white"
              placeholder="Tu nombre completo"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-sky-200 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-colors bg-white"
              placeholder="tu@email.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 border border-sky-200 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-colors bg-white resize-none"
              placeholder="Cuéntanos sobre tu proyecto..."
            />
          </div>
          <Button type="submit" size="lg" className="w-full bg-sky-500 hover:bg-sky-600 text-white">
            <Send className="mr-2 h-5 w-5" />
            Enviar Mensaje
          </Button>
        </form>
      </div>
    </section>
  );
} 