import Image from "next/image";

export default function Page() {
  return (
    <section>
      <Image
        src="/profile_pic.jpeg"
        alt="Profile photo"
        className="rounded-full bg-gray-100 block lg:mt-5 mt-0 lg:mb-5 mb-10 mx-auto sm:float-right sm:ml-5 sm:mb-5 grayscale hover:grayscale-0"
        unoptimized
        width={160}
        height={160}
        priority
      />

      <h1 className="mb-8 text-2xl font-medium tracking-tight">
        Shreya M Prasanna
      </h1>

      <div className="prose prose-neutral dark:prose-invert">
        <p>Software Engineer II at UKG · Toronto, Canada</p>
        <p>I build enterprise applications using Java, Spring Boot, Angular and TypeScript, with a focus on backend performance, reliable releases and accessible user interfaces. I hold a Master of Engineering in Electrical and Computer Engineering from the University of Waterloo.</p>
        <h2>Professional Experience</h2>
        <h3>UKG — Software Engineer II</h3>
        <p>June 2025 – Present · Toronto, Canada</p>
        <ul>
          <li>Automated feature flag rollouts, validation and failure reporting using Jira, GitHub Actions and LaunchDarkly.</li>
          <li>Developed an end-to-end mobile device registration feature for secondary authentication using Angular, TypeScript, Node.js and Java.</li>
          <li>Improved performance of tenant transfer interfaces through lazy loading and a map-based dependency model.</li>
          <li>Improved notification deletion and data integrity using Java and SQL, validating linear performance scaling across 5 million records.</li>
          <li>Implemented keyboard navigation, focus management and screen reader support in accordance with WCAG 2.1 AA standards.</li>
        </ul>
        <h3>Clarivate — Software Engineer</h3>
        <p>May 2021 – July 2023 · Bangalore, India</p>
        <ul>
          <li>Migrated a patent application from Spring to Spring Boot.</li>
          <li>Optimized FastAPI endpoints and MySQL queries, reducing query time from two minutes to under ten seconds.</li>
          <li>Delivered 15+ Angular dashboard features and built multilingual Java translation services.</li>
        </ul>
      </div>
    </section>
  );
}
