import { useState } from "react";
import Section from "../components/Section";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin, Linkedin, Github, CheckCircle, XCircle } from "lucide-react";
import emailjs from '@emailjs/browser';

const Contact = () => {
    const { t } = useTranslation();
    const { email, phone, location, linkedinUrl, githubUrl } = t('personalInfo', { returnObjects: true }) as any;
    const contact = t('contact', { returnObjects: true }) as any;

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error' | null, text: string }>({
        type: null,
        text: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatusMessage({ type: null, text: '' });

        try {
            const result = await emailjs.send(
                'service_40jd1np',  // Service ID
                'template_d26o4ji', // Template ID
                {
                    name: formData.name,
                    email: formData.email,
                    message: formData.message
                },
                '_jKlWBagpMABQU1--' // Public Key
            );

            if (result.status === 200) {
                setStatusMessage({
                    type: 'success',
                    text: '✓ Message envoyé avec succès!'
                });
                // Reset form
                setFormData({
                    name: '',
                    email: '',
                    message: ''
                });
            }
        } catch (error) {
            console.error('EmailJS Error:', error);
            setStatusMessage({
                type: 'error',
                text: '✗ Échec de l\'envoi. Veuillez réessayer.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Section id="contact" title={t('sectionTitles.contact')}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <p className="text-[color:var(--secondary)] text-lg mb-8">
                        {contact.text}
                    </p>

                    <div className="space-y-6">
                        <a href={`mailto:${email}`} className="flex items-center gap-4 text-[color:var(--secondary)] hover:text-[color:var(--primary)] transition-colors group">
                            <div className="p-3 bg-[color:var(--secondary)]/10 rounded-lg group-hover:bg-[color:var(--primary)]/20 transition-colors">
                                <Mail size={24} />
                            </div>
                            <span className="text-lg">{email}</span>
                        </a>

                        <a href={`tel:${phone}`} className="flex items-center gap-4 text-[color:var(--secondary)] hover:text-[color:var(--primary)] transition-colors group">
                            <div className="p-3 bg-[color:var(--secondary)]/10 rounded-lg group-hover:bg-[color:var(--primary)]/20 transition-colors">
                                <Phone size={24} />
                            </div>
                            <span className="text-lg" dir="ltr">{phone}</span>
                        </a>

                        <div className="flex items-center gap-4 text-[color:var(--secondary)] group">
                            <div className="p-3 bg-[color:var(--secondary)]/10 rounded-lg">
                                <MapPin size={24} />
                            </div>
                            <span className="text-lg">{location}</span>
                        </div>
                    </div>

                    <div className="mt-12 flex gap-4">
                        <a
                            href={linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 bg-[color:var(--primary)] text-white rounded-lg hover:opacity-90 transition-colors font-medium flex items-center gap-2"
                        >
                            <Linkedin size={20} />
                            LinkedIn
                        </a>
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 bg-[color:var(--secondary)]/20 text-[color:var(--foreground)] rounded-lg hover:bg-[color:var(--secondary)]/30 transition-colors font-medium flex items-center gap-2"
                        >
                            <Github size={20} />
                            GitHub
                        </a>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 bg-[color:var(--secondary)]/10 p-8 rounded-2xl border border-[color:var(--border)]">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-[color:var(--muted)] mb-1">{contact.form.name}</label>
                        <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 bg-[color:var(--background)] border border-[color:var(--border)] rounded-lg focus:outline-none focus:border-[color:var(--primary)] text-[color:var(--foreground)]"
                            placeholder={contact.form.name}
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-[color:var(--muted)] mb-1">{contact.form.email}</label>
                        <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 bg-[color:var(--background)] border border-[color:var(--border)] rounded-lg focus:outline-none focus:border-[color:var(--primary)] text-[color:var(--foreground)]"
                            placeholder="votre@email.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-[color:var(--muted)] mb-1">{contact.form.message}</label>
                        <textarea
                            id="message"
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 bg-[color:var(--background)] border border-[color:var(--border)] rounded-lg focus:outline-none focus:border-[color:var(--primary)] text-[color:var(--foreground)]"
                            placeholder={contact.form.message}
                        ></textarea>
                    </div>

                    {/* Status Message */}
                    {statusMessage.type && (
                        <div className={`flex items-center gap-2 p-3 rounded-lg ${statusMessage.type === 'success'
                            ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                            : 'bg-red-500/10 text-red-500 border border-red-500/20'
                            }`}>
                            {statusMessage.type === 'success' ? (
                                <CheckCircle size={20} />
                            ) : (
                                <XCircle size={20} />
                            )}
                            <span className="text-sm font-medium">{statusMessage.text}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)] text-white font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Envoi en cours...' : contact.form.send}
                    </button>
                </form>
            </div>
        </Section>
    );
};

export default Contact;
