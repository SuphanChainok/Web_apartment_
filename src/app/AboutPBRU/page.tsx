export default function AboutPBRUPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 sm:px-10">
        <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex items-center rounded-full bg-pbru-100 px-4 py-2 text-sm font-semibold text-pbru-800">About SCD PBRU</span>
            <div className="rounded-3xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/10">จำนวนผู้ชม : 420</div>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Sustainable Community Development (SCD)</h1>

          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6 text-slate-700">
              <p className="leading-8">
                คือการจัดอันดับผู้ประกอบโครงการด้านการศึกษาระดับอุดมศึกษาที่ช่วยให้นักศึกษาและผู้ปกครองสามารถเลือก
                สถาบันอุดมศึกษาที่เหมาะสมและมีวิธีการศึกษาต่อเนื่องเพื่อเพิ่มความรู้ให้กับชุมชนการพัฒนาความยั่งยืน ซึ่งเครื่องมือ
                สำหรับนักศึกษาที่ช่วยในการดูสถาบันอุดมศึกษาสำหรับโปรแกรมที่มีความรู้ได้ใช้ในการพัฒนาชุมชนอย่างยั่งยืน ทั้งยังเป็นเครื่องมือ
                ประเมินการบริหารจัดการของมหาวิทยาลัยในการแข่งขันระดับประเทศและนานาชาติ และวางเป้าหมายด้านการจัดการที่เหมาะสมโดยมีจุดมุ่งหมาย
                เพื่อยกระดับการแข่งขันระดับนานาชาติของมหาวิทยาลัยด้านการพัฒนาชุมชนอย่างยั่งยืน
              </p>
              <p className="leading-8">
                วัตถุประสงค์ของการจัดอันดับดังกล่าวเป็นการเปรียบเทียบของมหาวิทยาลัยชั้นนำทั่วโลก โดยมีเกณฑ์ของตัว
                ชี้วัดทั้งหมด 11 ตัวชี้วัดใน 7 ด้าน ได้แก่ นโยบายการพัฒนาชุมชนอย่างยั่งยืน หลักสูตรการเรียนการสอนเกี่ยวกับ
                การพัฒนาชุมชนอย่างยั่งยืน การบริการวิชาการเพื่อการพัฒนาชุมชนอย่างยั่งยืน การทำบุญร่วมวัฒนธรรมชุมชนอย่างยั่งยืน
                การพัฒนาการวิจัยชุมชนอย่างยั่งยืน ศูนย์การทำงานเพื่อการพัฒนาชุมชนอย่างยั่งยืน และรางวัลในการพัฒนาชุมชนอย่างยั่งยืน
              </p>
              <p className="leading-8">
                มหาวิทยาลัยจะใช้ตัวชี้วัดเหล่านี้ในการกำกับการดำเนินโครงการและจัดอันดับมหาวิทยาลัยเพื่อการพัฒนาชุมชนท้องถิ่นอย่างยั่งยืน
                โดยคณะกรรมการจะเก็บรวบรวมข้อมูลและเตรียมความพร้อมสู่การจัดอันดับดังกล่าว
              </p>

              <a href="#" className="inline-flex w-full items-center justify-center rounded-full bg-pbru-700 px-8 py-3 text-sm font-semibold text-white transition hover:bg-pbru-800 sm:w-auto">ตัวชี้วัดของ SCD</a>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative flex h-full w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-pbru-100 via-white to-slate-100 p-8 shadow-soft">
                <div className="mb-4 inline-flex rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-pbru-700 shadow-sm">SCD Illustration</div>
                <div className="h-72 w-full rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(79,174,134,0.18),_transparent_35%),linear-gradient(180deg,_#ffffff_0%,_#d3f2dd_100%)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
