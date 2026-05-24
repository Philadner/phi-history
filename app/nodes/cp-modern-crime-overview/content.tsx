import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Modern Crime Overview",
  hook: "Reported crime rose in the modern period, but that did not always mean there was far more crime.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Reported crime rose after 1900, but this partly reflected better reporting and recording rather than only more offending.",
          "New laws reflected changing attitudes to race, gender, sexuality, drugs, abortion and domestic abuse.",
          "Technology, travel and challenges to authority created new forms of old crimes, such as cyber fraud, people trafficking and terrorism.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why reported crime rose</p>
        <p>The modern crime graph rose because the system counted crime more effectively.</p>
        <p>Telephones made it easier to contact the police, and victims often needed a police report to claim insurance for burglary or theft.</p>
        <p>Police also became better trained in dealing with violent and sexual offences, so crimes that once stayed hidden were more likely to be reported.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">What counted as crime</p>
        <p>The 1960s and 1970s show how society changed the law.</p>
        <p>The Sexual Offences Act 1967 decriminalised homosexuality for men over 21, the Abortion Act 1967 legalised abortion in limited circumstances, and the Race Relations Act 1968 widened protection against racial discrimination.</p>
        <p>At the same time, the Misuse of Drugs Act 1971 made many drugs illegal, so greater freedom in society did not always mean fewer laws.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">New methods, old motives</p>
        <p>Many modern crimes were not completely new.</p>
        <p>Fraud, blackmail and smuggling already existed, but computers, the internet, air travel and container shipping let offenders work faster, further away and on a larger scale.</p>
        <p>For GCSE answers, link examples to the themes of technology, travel and authority rather than just listing crimes.</p>
      </div>

      <NodeRevisionPrompt>
        Why did reported crime rise in the modern period?
      </NodeRevisionPrompt>
    </>
  );
}
