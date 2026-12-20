import { useState } from 'react';
import type { StoreConfig } from '../types/store';
import { buildWhatsAppUrl } from '../utils/format';
import { ArrowRightIcon } from './Icons';

interface ContactSectionProps {
  store: StoreConfig;
}

const inputClass =
  'mt-1.5 w-full border border-hairline bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none';

export function ContactSection({ store }: ContactSectionProps) {
  const { contact } = store;
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = [name.trim() && `Hola, soy ${name.trim()}.`, message.trim()]
      .filter(Boolean)
      .join(' ');
    window.open(
      buildWhatsAppUrl(store.whatsappPhone, text || 'Hola, quería hacer una consulta.'),
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="theme-surface-transition scroll-mt-16 bg-elevated"
    >
      {/* Alto mínimo: pantalla completa debajo del header fijo (64px) */}
      <div className="mx-auto grid min-h-[calc(100svh-64px)] max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Datos de contacto */}
        <div className="px-4 py-14 sm:px-6 lg:col-span-5 lg:border-r lg:border-hairline lg:px-8 lg:py-20">
          <p className="mono-meta text-[11px] text-muted">Contacto</p>
          <h2 id="contacto-title" className="mt-6 text-[40px] text-ink sm:text-[52px]">
            Hablemos de tu espacio
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
            Escribinos por WhatsApp y te ayudamos a elegir la luz justa para cada ambiente.
          </p>

          <dl className="mt-10 divide-y divide-hairline border-y border-hairline">
            <div className="grid grid-cols-3 gap-4 py-4">
              <dt className="mono-meta text-[10px] text-muted">Ubicación</dt>
              <dd className="col-span-2 text-sm text-ink">{contact.address}</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-4">
              <dt className="mono-meta text-[10px] text-muted">Horarios</dt>
              <dd className="col-span-2 space-y-0.5 text-sm text-ink">
                {contact.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-4">
              <dt className="mono-meta text-[10px] text-muted">Email</dt>
              <dd className="col-span-2 text-sm text-ink">
                <a href={`mailto:${contact.email}`} className="hover:text-accent">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-4">
              <dt className="mono-meta text-[10px] text-muted">Instagram</dt>
              <dd className="col-span-2 text-sm text-ink">{contact.instagram}</dd>
            </div>
          </dl>
        </div>

        {/* Formulario que abre WhatsApp */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-end gap-5 border-t border-hairline px-4 py-14 sm:px-6 lg:col-span-7 lg:border-t-0 lg:px-8 lg:py-20"
        >
          <p className="mono-meta text-[11px] text-muted">Escribinos</p>
          <div>
            <label htmlFor="contact-name" className="mono-meta block text-[10px] text-muted">
              Nombre
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Tu nombre"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="mono-meta block text-[10px] text-muted">
              Consulta
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Contanos qué ambiente querés iluminar..."
              className={`${inputClass} resize-none`}
            />
          </div>
          <button
            type="submit"
            className="mono-meta group inline-flex items-center justify-between gap-3 self-start border border-ink bg-ink px-5 py-3 text-[11px] text-surface transition-colors duration-150 hover:bg-surface hover:text-ink"
          >
            Enviar por WhatsApp
            <ArrowRightIcon
              size={16}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </button>
        </form>
      </div>
    </section>
  );
}
