const plasmaImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA87yPyKIY2Jq677aDFjE1YPshcx_Oy1hWZQ-J1sMe3I59huBuS0HCgU5p0QZn9j43FmQRybDzxNNp-dQnBEGNb5a8wEyD8G94ieof4VZoU4QkqIiHHh0qgIAefGk8Sad6QJWldbeQNHqr-5ooe9aap5cw67PlqPYT89fwRHhOFD00LhlHc3PBuorJmYWKlE3kxfjHpa1FI33MSAJp85IX69SP8NkgC-xaDYDkjGDy0yOVR5gI44X6jYS1FAHG9FSC0-apalJAePIM'

const plasmaAlt =
  'Industrial plasma cutter slicing through a thick steel plate with vibrant blue and orange electrical arcs. The composition is a dynamic top-down view showing the clean kerf and precise edge quality. The atmosphere is professional and highlights advanced manufacturing technology in a light-mode factory setting.'

const forgingImg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAKOTZvfsHClSpfOJ1r37L0jvZnqQb-qW3esGzeZu1yIezE6qA6degDNrSW0DtneBNn1xjkzVVjcB9A_7suKR5CxNqeGeS2t_6arbypx6UQrxXn02BTSfVjPPU01UCmgOeKGdZ0vYYAri5V7Vrq0EiNLFnBm7ZdKDlNu0ZDwWMu1aii_dyHC8Jrn3QDe2J_5rZvcD5zZFvTns8hyklY961Fl3wX57dyudw8_HpMHu8KzpEjrx7VzJ1XXdSFOr_zL83DcrT4XAMQtMQ'

const forgingAlt =
  'A massive hydraulic forging press shaping a glowing hot steel ingot in a professional manufacturing plant. The scene captures the raw power and heat of industrial metalworking, balanced with modern safety and clean workshop standards. Lighting is high-key with warm orange accents from the heated metal.'

export function ServicesPlasmaForgingRow() {
  return (
    <div className="mb-32 grid grid-cols-1 gap-12 md:grid-cols-2">
      <div className="flex flex-col border border-slate-200 bg-white transition-colors duration-300 hover:border-primary">
        <div className="h-64 overflow-hidden">
          <img className="h-full w-full object-cover" src={plasmaImg} alt={plasmaAlt} />
        </div>
        <div className="flex flex-1 flex-col p-8">
          <h3 className="mb-3 font-headline-md text-xl uppercase tracking-tighter text-primary">
            CNC Plasma Cutting
          </h3>
          <p className="mb-6 font-body-base text-sm text-secondary">
            Utilizing state-of-the-art thermal cutting technology to profile heavy steel plates with extreme
            accuracy and clean edges.
          </p>
          <div className="mt-auto space-y-2 border-t border-slate-100 pt-6">
            <div className="flex justify-between text-label-bold text-xs uppercase tracking-widest text-slate-400">
              <span>Plate Thickness</span>
              <span className="text-primary">Up to 150mm</span>
            </div>
            <div className="flex justify-between text-label-bold text-xs uppercase tracking-widest text-slate-400">
              <span>Edge Quality</span>
              <span className="text-primary">ISO 9013 Class 3</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col border border-slate-200 bg-white transition-colors duration-300 hover:border-primary">
        <div className="h-64 overflow-hidden">
          <img className="h-full w-full object-cover" src={forgingImg} alt={forgingAlt} />
        </div>
        <div className="flex flex-1 flex-col p-8">
          <h3 className="mb-3 font-headline-md text-xl uppercase tracking-tighter text-primary">
            Metal Forging
          </h3>
          <p className="mb-6 font-body-base text-sm text-secondary">
            Structural integrity through heat and pressure. Our forging process refines the grain structure for
            maximum fatigue resistance.
          </p>
          <div className="mt-auto space-y-2 border-t border-slate-100 pt-6">
            <div className="flex justify-between text-label-bold text-xs uppercase tracking-widest text-slate-400">
              <span>Max Force</span>
              <span className="text-primary">5000 Tons</span>
            </div>
            <div className="flex justify-between text-label-bold text-xs uppercase tracking-widest text-slate-400">
              <span>Process</span>
              <span className="text-primary">Open &amp; Closed Die</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
