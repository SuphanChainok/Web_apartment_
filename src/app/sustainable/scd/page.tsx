const cards = [
  {
    title: "การประชุมหน่วยงาน",
    description: "ร่วมทำงานกับชุมชนและเครือข่ายพื้นที่อย่างสม่ำเสมอ",
  },
  {
    title: "แผนปฏิบัติการ",
    description: "จัดทำกรอบเวลาพัฒนาและประเมินผลตัวชี้วัด",
  },
  {
    title: "การปลูกพืช",
    description: "สนับสนุนเศรษฐกิจฐานรากผ่านเกษตรอินทรีย์",
  },
];

export default function SCDPage() {
  return (
    <div className="min-h-screen bg-hero-gradient text-slate-950">
      <header className="w-full bg-pbru-700/95 shadow-soft text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <div className="rounded-3xl bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-slate-950/10">
              PBRU
            </div>
            <div>
              <p className="text-sm opacity-90">การพัฒนาที่ยั่งยืน</p>
              <strong className="text-base">มหาวิทยาลัยราชภัฏเพชรบุรี · SDGs · SCD Rankings</strong>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-sm font-medium">
            <a href="/" className="transition hover:text-pbru-200">หน้าแรก</a>
            <a href="#" className="transition hover:text-pbru-200">SDGs PBRU</a>
            <div className="group relative">
              <a href="/sustainable/scd" className="inline-flex items-center transition hover:text-pbru-200">SCD PBRU</a>
              <div className="invisible absolute left-0 top-full mt-2 hidden w-56 rounded-2xl bg-slate-950/95 p-4 text-sm text-white shadow-xl transition duration-200 group-hover:visible group-hover:block">
                <a href="/AboutPBRU" className="block rounded-xl px-3 py-2 transition hover:bg-pbru-500/20">เกี่ยวกับ SCD PBRU</a>
                <a href="#" className="block rounded-xl px-3 py-2 transition hover:bg-pbru-500/20">ตัวชี้วัด : SCD PBRU</a>
              </div>
            </div>
            <a href="#" className="transition hover:text-pbru-200">คณะทำงาน</a>
            <a href="#" className="rounded-full bg-white px-5 py-2 text-pbru-700 shadow-lg shadow-pbru-700/20 transition hover:bg-slate-100">ปฏิทินการดำเนินงาน</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-12">
        <section className="rounded-[2rem] border border-white/50 bg-white/80 p-8 shadow-soft backdrop-blur-xl sm:p-12">
          <div className="mb-4 inline-flex rounded-full bg-pbru-100 px-4 py-2 text-sm font-semibold text-pbru-800">จำนวนผู้ชม : 970</div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Sustainable Community Development (SCD)</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">Phetchaburi Rajabhat University and Sustainable Community Development</p>
          <div className="mt-8 h-1 w-28 rounded-full bg-pbru-500" />
          <p className="mt-6 text-xl font-medium text-slate-800">มหาวิทยาลัยพัฒนาชุมชนท้องถิ่นยั่งยืน</p>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
            <div className="rounded-full bg-pbru-100 px-4 py-2 text-sm font-semibold text-pbru-800">SCD PBRU 2025</div>
            <h2 className="mt-6 text-3xl font-semibold text-slate-950">รายงานและตัวชี้วัดชุมชนยั่งยืนประจำปี</h2>
            <p className="mt-4 text-slate-700 leading-8">
              อัปเดตข้อมูลการพัฒนาชุมชนท้องถิ่นและตัวชี้วัด SDG ที่มีผลต่อการจัดอันดับในปี 2025
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
              <span>1 ธันวาคม 2025 · 11:14 น.</span>
              <a href="#" className="text-pbru-700 font-semibold transition hover:text-pbru-900">Read More »</a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-pbru-100 via-white to-slate-100 p-8 shadow-soft">
            <div className="mb-5 inline-flex rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-pbru-700 shadow-sm">SCD PBRU</div>
            <div className="h-full rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(79,174,134,0.18),_transparent_35%),linear-gradient(180deg,_#ffffff_0%,_#d3f2dd_100%)] p-8" />
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <article key={card.title} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-5 h-40 rounded-3xl bg-gradient-to-br from-pbru-100 via-white to-slate-100" />
              <div className="space-y-3">
                <h2 className="text-xl font-semibold text-slate-950">{card.title}</h2>
                <p className="text-slate-600">{card.description}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
