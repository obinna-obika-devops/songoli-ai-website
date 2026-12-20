import AIReceptionist from "./components/AIReceptionist";

const services = [
  {
    number: "01",
    title: "Agentic AI",
    description:
      "Intelligent AI agents that automate tasks and simplify business operations.",
  },
  {
    number: "02",
    title: "Business Automation",
    description:
      "Automate repetitive workflows, reduce manual work and improve productivity.",
  },
  {
    number: "03",
    title: "Cloud & DevOps",
    description:
      "Secure, scalable cloud infrastructure and automated deployment solutions.",
  },
  {
    number: "04",
    title: "MLOps & LLMOps",
    description:
      "Deploy, monitor and manage machine learning and generative AI systems.",
  },
  {
    number: "05",
    title: "AI Receptionists",
    description:
      "Intelligent assistants for customer inquiries and appointment scheduling.",
  },
  {
    number: "06",
    title: "AI Consulting",
    description:
      "Practical AI strategies tailored to your business needs.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#071225] text-white">
      <header className="border-b border-white/10">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-6">
          <a href="#" className="text-3xl font-bold">
            SONGOLI<span className="text-[#168AFF]"> AI</span>
          </a>

          <div className="flex flex-wrap gap-6 text-sm text-gray-300">
            <a href="#">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-32">
        <p className="mb-6 text-sm font-semibold tracking-widest text-[#168AFF]">
          AI • AUTOMATION • CLOUD
        </p>

        <h1 className="max-w-5xl text-5xl font-bold leading-tight md:text-8xl">
          Intelligent Solutions.
          <br />
          <span className="text-[#168AFF]">Real Impact.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-gray-400">
          Helping businesses work smarter through artificial
          intelligence, intelligent automation and cloud technology.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="rounded-lg bg-[#168AFF] px-8 py-4 font-semibold hover:bg-blue-600"
          >
            Get Started
          </a>

          <a
            href="#services"
            className="rounded-lg border border-[#168AFF] px-8 py-4 font-semibold hover:bg-white/10"
          >
            Explore Services
          </a>
        </div>
      </section>

      <section
        id="services"
        className="border-t border-white/10 bg-[#0B1A30] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="font-semibold text-[#168AFF]">
            WHAT WE DO
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Our Services
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="rounded-2xl border border-white/10 bg-[#071225] p-8 transition hover:border-[#168AFF]"
              >
                <span className="text-3xl font-bold text-[#168AFF]">
                  {service.number}
                </span>

                <h3 className="mt-6 text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-relaxed text-gray-400">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <p className="font-semibold text-[#168AFF]">
          WHO WE ARE
        </p>

        <h2 className="mt-4 text-4xl font-bold">
          About Songoli AI
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-400">
          Songoli AI is an AI and technology consulting company
          focused on helping businesses simplify operations,
          improve efficiency and solve real-world problems
          through intelligent automation and cloud engineering.
        </p>
      </section>

      <section
        id="contact"
        className="bg-[#0B1A30] px-6 py-24 text-center"
      >
        <h2 className="text-4xl font-bold">
          Ready to transform your business?
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg text-gray-400">
          Discover how Songoli AI can help your business automate,
          innovate and grow.
        </p>

        <p className="mt-8 font-semibold text-[#168AFF]">
          Consultation booking coming soon.
        </p>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-gray-400">
        © 2026 Songoli AI. All rights reserved.
      </footer>
    <AIReceptionist />
    </main>
  );
}