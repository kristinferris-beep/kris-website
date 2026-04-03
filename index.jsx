export default function KrisConsultingWebsite() {
  const services = [
    {
      title: "Chief of Staff Support",
      description:
        "A strategic right hand to founders and executives. I help run the business, drive priorities forward, and create clarity across teams.",
    },
    {
      title: "Operations and Systems",
      description:
        "I build the structure most companies are missing. Hiring processes, performance systems, workflows, and internal operations that actually work.",
    },
    {
      title: "AI Enabled Execution",
      description:
        "I use AI to move faster. Drafting, organizing, analyzing, and building systems so teams spend less time on manual work and more time executing.",
    },
  ];

  const work = [
    {
      title: "Hiring Systems",
      summary: `The problem: Hiring was inconsistent and decisions were subjective.
The work: Built a structured interview process, scorecards, and clear stages.
The result: Faster decisions and more consistent hires.`,
    },
    {
      title: "Career Paths and Performance",
      summary: `The problem: Employees did not know what growth looked like.
The work: Created career paths and performance frameworks tied to real expectations.
The result: Clearer progression and stronger accountability across teams.`,
    },
    {
      title: "Executive Operations",
      summary: `The problem: Leadership was busy but lacked visibility and alignment.
The work: Implemented structure around priorities, meetings, and follow through.
The result: Better decision making and clearer execution across the business.`,
    },
    {
      title: "Business Operations",
      summary: `The problem: Core processes did not exist or were inconsistent.
The work: Built onboarding, communication systems, and internal workflows from scratch.
The result: A more organized and scalable operation.`,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-100 via-white to-cyan-100 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Kris Ferris
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              The person you bring in when things feel messy, unclear, or stuck
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-700">
              I work as a Chief of Staff and operations partner to founders and leadership teams. I help turn ideas into execution, build structure where there is none, and make the business run better.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-sm hover:opacity-90"
              >
                Work with me
              </a>
              <a
                href="#work"
                className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-medium hover:bg-white"
              >
                See what I’ve built
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-semibold tracking-tight text-center">
            A common starting point
          </h2>

          <div className="mt-8 space-y-5 text-lg text-slate-700 leading-8">
            <p>
              A founder once told me, “We are growing fast, but everything feels chaotic. Hiring is inconsistent. Meetings go nowhere. People are busy, but I am not sure the right things are getting done.”
            </p>

            <p>
              Nothing was broken enough to stop the business. But everything was just unstructured enough to slow it down.
            </p>

            <p>
              I stepped in, built a hiring process, created clearer ownership, tightened how meetings were run, and put systems in place so work did not get lost.
            </p>

            <p className="font-medium text-slate-900">
              Within a few months, the business felt different. Clearer. Faster. More in control.
            </p>

            <p>
              That is the work I do.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl bg-white p-6 shadow-md border border-slate-100"
            >
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SIMPLE EXPLANATION */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            What this actually means
          </h2>
          <p className="mt-6 text-lg text-slate-700 leading-8">
            You have too much going on. Priorities are unclear. Things slip. People are busy but not always aligned.
          </p>
          <p className="mt-4 text-lg text-slate-700 leading-8">
            I step in, create structure, and make sure the right things actually get done.
          </p>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight">
            What I’ve built
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {work.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white p-6 shadow-sm border border-slate-100"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 whitespace-pre-line">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI */}
      <section>
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            Where AI fits in
          </h2>
          <p className="mt-6 text-lg text-slate-700 leading-8">
            I use AI as a tool to move faster and think better. It helps me draft, organize, and build systems quickly, without losing quality or context.
          </p>
          <p className="mt-4 text-lg text-slate-700 leading-8">
            It is not the work. It is how the work gets done better.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            Let’s work together
          </h2>
          <p className="mt-6 text-lg text-slate-300">
            If you need a Chief of Staff, an operations partner, or someone to bring structure to your business, reach out.
          </p>

          <div className="mt-8 space-y-2 text-sm">
            <p>Email: yourname@email.com</p>
            <p>LinkedIn: linkedin.com/in/yourprofile</p>
            <p>Southern California</p>
          </div>
        </div>
      </section>
    </div>
  );
}
