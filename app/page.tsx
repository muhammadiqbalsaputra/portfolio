"use client";

import Image from 'next/image';
import { Inter } from 'next/font/google';
import { FormEvent, useEffect, useState } from 'react';

const inter = Inter({ subsets: ['latin'] });

const portfolioItems = [
  {
    id: 1,
    title: 'Sistem Aplikasi BANGSIS',
    category: 'Web Developer - Internship',
    image: '/assets/images/ProjectBangsis.png',
    description: 'Mengembangkan dan memelihara aplikasi web berbasis PHP untuk mendukung kebutuhan operasional TNI, dengan fokus pada peningkatan efisiensi proses dan pengelolaan data MySQL.',
    tags: ['PHP', 'MySQL', 'Web Application'],
  },
  {
    id: 2,
    title: 'IT Support - PT Bumi Daya Plaza',
    category: 'IT Support',
    image: '/assets/images/IT-Support-Services.jpg',
    description: 'Memberikan dukungan teknis serta membantu pengembangan dan pemeliharaan aplikasi web berbasis Laravel. Berkolaborasi dengan tim untuk menangani kebutuhan teknis dan memastikan sistem berjalan dengan baik.',
    tags: ['Laravel', 'MySQL', 'IT Support'],
  },
];

const stats = [
  { value: '1+', label: 'Tahun Pengalaman' },
  { value: '2', label: 'Project Unggulan' },
];

const skills = [
  { value: 'Laravel', percent: 95 },
  { value: 'Frontend Development', percent: 92 },
  { value: 'Database', percent: 88 },
  { value: 'IT Support', percent: 98 },
];

const truncateText = (text: string, length = 110) =>
  text.length > length ? `${text.slice(0, length).trim()}...` : text;

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [activeProject, setActiveProject] = useState<typeof portfolioItems[number] | null>(null);
  const [year, setYear] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const dark = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
    setIsDark(dark);
    setYear(String(new Date().getFullYear()));
  }, []);

  const toggleTheme = () => {
    const nextTheme = !isDark;
    document.documentElement.classList.toggle('dark', nextTheme);
    localStorage.setItem('theme', nextTheme ? 'dark' : 'light');
    setIsDark(nextTheme);
  };

  const closeMobileMenu = () => setMobileOpen(false);
  const openProject = (item: typeof portfolioItems[number]) => setActiveProject(item);
  const closeProject = () => setActiveProject(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio Contact: ${formData.subject}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`,
    );

    window.location.href = `mailto:muhammadiqbaallsaputra@gmail.com?subject=${subject}&body=${body}`;
    setFormStatus('Membuka aplikasi email untuk mengirim pesan...');
  };

  return (
    <main className={`${inter.className} bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100`}>
      <header id="site-header" className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/20 bg-white/80 backdrop-blur-xl transition-all duration-300 dark:border-slate-800/20 dark:bg-slate-950/80">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Navigasi utama">
          <a href="#home" className="group flex items-center gap-3 font-display font-extrabold tracking-tight">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5">
                <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5z" fill="currentColor" />
                <path d="M4 20c0-4.42 3.58-8 8-8s8 3.58 8 8H4z" fill="currentColor" />
              </svg>
            </span>
            <span>
              Muhammad Iqbal Saputra
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            <a className="nav-link" href="#home">Profil</a>
            <a className="nav-link" href="#about">Tentang</a>
            <a className="nav-link" href="#portfolio">Portfolio</a>
            <a className="nav-link" href="#contact">Kontak</a>
          </div>

          <div className="flex items-center gap-2">
            <button id="theme-toggle" className="icon-button" type="button" aria-label="Ubah tema" onClick={toggleTheme}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 3v2M12 19v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M3 12h2M19 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </button>
            <button id="mobile-menu-button" className="icon-button md:hidden" type="button" aria-expanded={mobileOpen} aria-controls="mobile-menu" aria-label="Buka menu" onClick={() => setMobileOpen(!mobileOpen)}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>

        <div id="mobile-menu" className={`${mobileOpen ? 'block' : 'hidden'} border-t border-slate-200/70 bg-white/95 px-5 py-4 shadow-xl backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 md:hidden`}>
          <div className="flex flex-col gap-1">
            <a className="mobile-link" href="#home" onClick={closeMobileMenu}>Profil</a>
            <a className="mobile-link" href="#about" onClick={closeMobileMenu}>Tentang</a>
            <a className="mobile-link" href="#portfolio" onClick={closeMobileMenu}>Portfolio</a>
            <a className="mobile-link" href="#contact" onClick={closeMobileMenu}>Kontak</a>
          </div>
        </div>
      </header>

      <section id="home" className="relative isolate flex min-h-screen items-center overflow-hidden pt-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.18),transparent_30%),radial-gradient(circle_at_85%_25%,rgba(14,165,233,0.14),transparent_30%)]"></div>
        <div className="absolute right-[-10%] top-[15%] -z-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl"></div>
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-28">
          <div className="space-y-8" data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm backdrop-blur dark:border-indigo-900 dark:bg-slate-900/60 dark:text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              Web Developer & IT Support
            </span>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">Web Developer & IT Support</p>
            <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-gradient">Membangun Solusi Web dan Teknologi</span> yang efektif.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Saya Muhammad Iqbal Saputra, Web Developer & IT Support dengan pengalaman praktis dalam pengembangan aplikasi web, dukungan teknis, dan pemecahan masalah TI. Saya terbiasa bekerja dengan kebutuhan pengguna serta membantu memastikan sistem berjalan secara efektif.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#portfolio" className="btn-primary">Lihat Portfolio <span>↗</span></a>
              <a href="#contact" className="btn-secondary">Hubungi Saya</a>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
              <span>✦ 1+ Tahun Pengalaman</span>
              <span>✦ Siap beradaptasi dengan kebutuhan tim dan perusahaan</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md" data-reveal data-delay="120">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/20 via-sky-400/10 to-transparent blur-2xl"></div>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 p-3 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-900/70">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-slate-200 dark:bg-slate-800">
                <Image src="/assets/images/foto-iqbal.jpg.jpeg" alt="Foto Muhammad Iqbal Saputra" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-pad border-y border-slate-200/70 bg-white dark:border-slate-800/70 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
            <div data-reveal>
              <p className="eyebrow">Tentang Saya</p>
              <h2 className="section-title">Profil Singkat</h2>
              <p className="mt-6 leading-8 text-slate-600 dark:text-slate-300">
                Saya memiliki pengalaman praktis dalam pengembangan aplikasi web, pemrograman, dukungan teknis, dan pengelolaan sistem. Saya terbiasa memahami kebutuhan pengguna, menyelesaikan masalah teknis, serta mengembangkan solusi yang membantu meningkatkan efektivitas pekerjaan.
              </p>
              <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
                Saya mengutamakan komunikasi yang jelas, penyelesaian masalah secara sistematis, serta solusi yang mudah digunakan dan sesuai dengan kebutuhan pengguna.
              </p>
              <a href="/assets/file/CV%20IQBALL.pdf" download className="btn-secondary mt-8 inline-flex items-center gap-2">Unduh CV <span aria-hidden="true">📄</span></a>
            </div>

            <div className="space-y-6" data-reveal data-delay="100">
              <div className="grid gap-5 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="stat-card p-6">
                    <div className="text-4xl font-black tracking-tight text-slate-900 dark:text-slate-100">{stat.value}</div>
                    <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-[2rem] border border-slate-200 p-6 dark:border-slate-800">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="font-bold">Keahlian Utama</h3>
                  <span className="text-xs text-slate-500">Terpilih</span>
                </div>
                <div className="space-y-5">
                  {skills.map((skill) => (
                    <div key={skill.value}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span>{skill.value}</span>
                        <span>{skill.percent}%</span>
                      </div>
                      <div className="progress">
                        <span style={{ width: `${skill.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="section-pad">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
            <div>
              <p className="eyebrow">Project Terpilih</p>
              <h2 className="section-title">Project & Pengalaman</h2>
              <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">
                Project yang memperlihatkan kemampuan saya dalam pengembangan web dan dukungan TI.
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {portfolioItems.map((item) => (
              <article key={item.id} className="portfolio-card flex h-full flex-col p-5 bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100" data-reveal>
                <div className="portfolio-media mb-5 max-h-44 sm:max-h-52">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>
                <div className="mb-5">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">{item.category}</span>
                    <span className="text-slate-400">0{item.id}</span>
                  </div>
                  <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{truncateText(item.description, 110)}</p>
                </div>
                <div className="mt-auto flex justify-end">
                  <button type="button" className="btn-primary px-4 py-2 text-xs" onClick={() => openProject(item)}>Lihat Project</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeProject && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
          <div className="modal-panel">
            <div className="modal-header">
              <div>
                <p className="eyebrow">Project detail</p>
                <h3 id="project-modal-title" className="text-2xl font-bold text-slate-900 dark:text-slate-100">{activeProject.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{activeProject.category}</p>
              </div>
              <button type="button" className="icon-button" onClick={closeProject} aria-label="Tutup detail project">
                <span className="text-xl">×</span>
              </button>
            </div>
            <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_0.95fr]">
              <div className="relative overflow-hidden rounded-[1.5rem] bg-slate-200 dark:bg-slate-800 h-72">
                <Image src={activeProject.image} alt={activeProject.title} fill className="object-cover" />
              </div>
              <div className="space-y-4">
                <p className="text-slate-600 dark:text-slate-300">{activeProject.description}</p>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-600/20 dark:text-indigo-200">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <section id="contact" className="section-pad border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
          <div data-reveal>
            <p className="eyebrow">Hubungi Saya</p>
            <h2 className="section-title text-[clamp(1.8rem,4vw,2.6rem)]">Siap Berkontribusi Bersama Tim Anda.</h2>
            <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base sm:leading-8">
              Terbuka untuk kesempatan sebagai Web Developer, IT Support, dan posisi terkait teknologi. Saya siap berkontribusi, belajar, dan berkembang bersama tim.
            </p>
            <div className="mt-8 space-y-3">
              <a href="mailto:muhammadiqbaallsaputra@gmail.com" className="contact-item flex-col items-center gap-2 rounded-[1.25rem] border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-950/70 sm:flex-row sm:items-center sm:gap-4 sm:p-4 sm:text-left">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">✉</span>
                <div className="flex min-w-0 flex-col gap-1">
                  <small className="text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">Email</small>
                  <strong className="break-words text-[0.74rem] leading-5 sm:text-sm">muhammadiqbaallsaputra@gmail.com</strong>
                </div>
              </a>
              <a href="tel:+62895411783280" className="contact-item flex-col items-center gap-2 rounded-[1.25rem] border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-950/70 sm:flex-row sm:items-center sm:gap-4 sm:p-4 sm:text-left">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">⌕</span>
                <div className="flex min-w-0 flex-col gap-1">
                  <small className="text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">Telepon</small>
                  <strong className="text-[0.74rem] leading-5 sm:text-sm">+62 895411783280</strong>
                </div>
              </a>
              <div className="contact-item flex-col items-center gap-2 rounded-[1.25rem] border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-950/70 sm:flex-row sm:items-center sm:gap-4 sm:p-4 sm:text-left">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">⌖</span>
                <div className="flex min-w-0 flex-col gap-1">
                  <small className="text-[0.65rem] uppercase tracking-[0.2em] text-slate-500">Lokasi</small>
                  <strong className="text-[0.74rem] leading-5 sm:text-sm">Jakarta, Indonesia</strong>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-950/60" data-reveal>
            <div className="space-y-5">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="field">
                  <span>Nama</span>
                  <input name="name" type="text" placeholder="Nama Anda" required minLength={2} value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} />
                  <small className="error"></small>
                </label>
                <label className="field">
                  <span>Email</span>
                  <input name="email" type="email" placeholder="email@domain.com" required value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} />
                  <small className="error"></small>
                </label>
              </div>
              <label className="field mt-4 sm:mt-8">
                <span>Subjek</span>
                <input name="subject" type="text" placeholder="Ringkas tujuan kontak Anda" required minLength={3} value={formData.subject} onChange={(event) => setFormData({ ...formData, subject: event.target.value })} />
                <small className="error"></small>
              </label>
              <label className="field mt-4 sm:mt-8">
                <span>Pesan</span>
                <textarea name="message" rows={6} placeholder="Tuliskan tujuan kontak Anda secara singkat." required minLength={10} value={formData.message} onChange={(event) => setFormData({ ...formData, message: event.target.value })} />
                <small className="error"></small>
              </label>
            </div>
            <button className="btn-primary mt-6 w-full justify-center" type="submit">Kirim Pesan <span>↗</span></button>
            {formStatus ? <p id="form-status" className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{formStatus}</p> : null}
          </form>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p className="text-sm text-slate-500">© {year || new Date().getFullYear()} Muhammad Iqbal Saputra.</p>
          <div className="flex items-center gap-5 text-sm">
            <a href="#about" className="footer-link">Tentang</a>
            <a href="#portfolio" className="footer-link">Portfolio</a>
            <a href="#contact" className="footer-link">Kontak</a>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed right-5 bottom-5 z-50 rounded-full border border-slate-200 bg-white p-3 shadow-xl transition hover:-translate-y-1 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100" aria-label="Kembali ke atas">↑</button>
          </div>
        </div>
      </footer>
    </main>
  );
}
