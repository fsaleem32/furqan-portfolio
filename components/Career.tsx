import { education, jobs } from "@/data/portfolio";

export default function Career() {
  return (
    <section className="careerband" id="career">
      <div className="wrap">
        <h2>Career</h2>
        <ul className="jobs">
          {jobs.map((job) => (
            <li key={job.company}>
              <span className="dates">{job.dates}</span>
              <div><h3>{job.company}</h3><small>{job.role}</small></div>
              <p>{job.text}</p>
            </li>
          ))}
        </ul>
        <div className="edu">
          {education.map((item) => (
            <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
