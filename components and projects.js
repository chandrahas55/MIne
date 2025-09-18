export default function Projects() {
  const projects = [
    {
      title: "Know Your College ChatBot",
      description:
        "Built a chatbot to answer student queries about college info using NLP.",
      date: "2022",
    },
    {
      title: "Fake Currency Detection",
      description:
        "Developed a Matlab-based image processing tool for detecting counterfeit notes.",
      date: "2021",
    },
  ];

  return (
    <section id="projects" className="mb-12">
      <h2 className="text-3xl font-semibold mb-4">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">{p.title}</h3>
            <p className="text-sm text-gray-600">{p.date}</p>
            <p className="mt-2">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
