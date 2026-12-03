import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PiArrowLeft, PiBriefcase, PiCode, PiHeart, PiDownloadSimple } from 'react-icons/pi';
import SEO from '../components/SEO';
import ContactPopup from '../components/ContactPopup';
import { PERSONAL_INFO, SKILLS, EXPERIENCE } from '../data/config';

export default function AboutMe() {
  const navigate = useNavigate();
  const [isContactMeOpen, setIsContactMeOpen] = useState(false);
  return (
    <div className="min-h-screen w-full bg-base text-t-primary relative z-10">
      <SEO
        title={`About Me | ${PERSONAL_INFO.name}`}
        description={`Learn more about ${PERSONAL_INFO.name}, ${PERSONAL_INFO.bio}`}
      />

      {/* Sticky Contact Button */}
      {PERSONAL_INFO.showContactButton && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsContactMeOpen(true)}
            className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors shadow-2xl cursor-pointer flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-black/50"
          >
            <PiBriefcase className="w-4 h-4" aria-hidden="true" />
            {PERSONAL_INFO.contactButtonLabel || 'Contact Me'}
          </button>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 pt-8 pb-24 md:pt-12 md:pb-32">
        <div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-t-muted hover:text-t-primary transition-colors mb-16 group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
          >
            <PiArrowLeft
              className="w-4 h-4 text-t-primary group-hover:-translate-x-1 transition-transform"
              aria-hidden="true"
            />
            <span className="text-sm font-medium tracking-wide uppercase">Back to Portfolio</span>
          </button>

          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start mb-24 relative">
            <div className="w-full max-w-72 md:w-1/3 self-center md:self-start md:sticky md:top-8">
              <img
                src={PERSONAL_INFO.profilePicture}
                alt={`${PERSONAL_INFO.name} profile photo`}
                width={400}
                height={400}
                className="w-full aspect-square rounded-3xl border border-border object-cover grayscale hover:grayscale-0 transition-[filter] duration-300"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="w-full md:w-2/3 flex flex-col gap-8 mt-4 md:mt-0">
              <div>
                <h1 className="text-5xl md:text-7xl font-serif italic lowercase mb-6">My Story</h1>
                <p className="text-xl text-t-muted leading-relaxed">{PERSONAL_INFO.about}</p>
              </div>
              <div className="h-px w-full bg-border my-4" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-serif italic lowercase flex items-center gap-3">
                    <PiCode className="w-6 h-6 text-t-muted" aria-hidden="true" /> Tech Stack &
                    Skills
                  </h2>
                  {PERSONAL_INFO.resumeUrl && (
                    <a
                      href={PERSONAL_INFO.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-transparent border border-border text-t-primary px-4 py-2 rounded-full text-xs font-medium hover:border-t-muted transition-colors cursor-pointer"
                    >
                      <PiDownloadSimple className="w-3.5 h-3.5" aria-hidden="true" />
                      Resume
                    </a>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Frontend', value: SKILLS.frontend },
                    { label: 'Design', value: SKILLS.design },
                    { label: 'Backend', value: SKILLS.backend },
                    { label: 'Other', value: SKILLS.other },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-2">
                      <span className="text-t-primary font-medium">{label}</span>
                      <span className="text-t-muted text-sm">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px w-full bg-border my-4" />

              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-serif italic lowercase flex items-center gap-3">
                    <PiBriefcase className="w-6 h-6 text-t-muted" aria-hidden="true" /> Experience
                  </h2>
                </div>

                <ol className="relative border-l border-border ml-3 flex flex-col gap-12">
                  {EXPERIENCE.map((job, index) => (
                    <li key={index} className="relative pl-8">
                      <div
                        className={`absolute left-0 top-2 w-3 h-3 -translate-x-1/2 rounded-full ring-4 ring-base ${
                          job.isCurrent ? 'bg-t-primary' : 'bg-border'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-2">
                        <div className="flex justify-between items-start">
                          <h3 className="text-lg font-medium text-t-primary">{job.role}</h3>
                          <span className="text-sm text-t-muted font-serif italic">
                            {job.period}
                          </span>
                        </div>
                        <span className="text-t-muted text-sm uppercase tracking-wide">
                          {job.company}
                        </span>
                        <p className="text-t-muted leading-relaxed mt-2">{job.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="h-px w-full bg-border my-4" />

              <div>
                <h2 className="text-2xl font-serif italic lowercase mb-6 flex items-center gap-3">
                  <PiHeart className="w-6 h-6 text-t-muted" aria-hidden="true" /> Know More
                </h2>
                <div className="flex flex-col gap-4">
                  {PERSONAL_INFO.knowMore.map((paragraph, index) => (
                    <p key={index} className="text-t-muted leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ContactPopup isOpen={isContactMeOpen} onClose={() => setIsContactMeOpen(false)} />
    </div>
  );
}
