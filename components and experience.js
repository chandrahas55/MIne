export default function Experience() {
  const jobs = [
    {
      role: "System Engineer",
      company: "Infosys Limited",
      date: "Sept 2021 – Present",
      location: "Hyderabad, Telangana",
      tasks: [
        "1+ year experience working on ABN HYD project",
        "Trained in Java, AngularJS, Spring Boot",
        "Worked with SQL Databases",
        "Contributed to Ekart Application development",
      ],
    },
  ];

  return (
    <section id="experience" className="mb-12">
      <h2 className="text-3xl font-semibold mb-4">Experience</h2>
      {jobs.map((job, i) => (
        <div key={i} className="bg-white p-4 rounded shadow mb-4">
          <h3 className="font-bold">
            {job.role} — {job.company}
          </h3>
          <p className="text-sm text-gray-600">
            {job.date} | {job.location}
          </p>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            {job.tasks.map((task, idx) => (
              <li key={idx}>{task}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
