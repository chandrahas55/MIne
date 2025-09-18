export default function Skills() {
  const skills = [
    "Java",
    "Spring Boot",
    "AngularJS",
    "Python",
    "HTML",
    "Data Structures",
    "SQL",
    "Matlab",
  ];

  return (
    <section id="skills" className="mb-12">
      <h2 className="text-3xl font-semibold mb-4">Skills</h2>
      <div className="flex flex-wrap gap-2">
        {skills.map((s, i) => (
          <span key={i} className="bg-gray-200 px-4 py-1 rounded-full text-sm">
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
