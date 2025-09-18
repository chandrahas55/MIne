export default function Education() {
  const schools = [
    {
      degree: "B.Tech in Computer Science & Engineering",
      school: "Vardhaman College of Engineering, Hyderabad",
      date: "2018 - 2021",
      grade: "7.36 CGPA",
    },
    {
      degree: "Diploma in Electrical & Electronics Engineering",
      school: "TRR College of Technology",
      date: "2015 - 2018",
      grade: "79%",
    },
  ];

  return (
    <section id="education" className="mb-12">
      <h2 className="text-3xl font-semibold mb-4">Education</h2>
      <ul className="space-y-4">
        {schools.map((edu, i) => (
          <li key={i} className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">{edu.degree}</h3>
            <p>{edu.school}</p>
            <p className="text-sm text-gray-600">
              {edu.date} | {edu.grade}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
