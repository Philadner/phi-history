import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Specialist Policing",
  hook: "Modern policing needs special units for drugs, dogs, public order and terrorism.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Modern policing expanded beyond the beat officer because crime and public order became more complex.",
          "Specialist teams deal with fraud, drugs, dogs, counter-terrorism, events, protests and other tasks needing extra training.",
          "This shows a shift from general local policing towards professional, technical and national policing.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Specialist units</p>
        <p>The Fraud Squad deals with complex financial crimes such as business fraud and stock market offences.</p>
        <p>Drug squads became important after the Misuse of Drugs Act 1971, targeting dealers, supply networks and organised crime.</p>
        <p>These units show that modern crime often required investigation beyond ordinary street patrols.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Dogs and public order</p>
        <p>The Metropolitan Police established a specialist dog section in 1946.</p>
        <p>Police dogs can search for drugs and explosives, track suspects, find missing people and support officers at major events.</p>
        <p>Public order units are also needed at protests, football matches and music gigs where crowd control is a major part of law enforcement.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Counter-terrorism</p>
        <p>Special Branch and counter-terrorism officers work with MI5 to detect and prevent threats to national security.</p>
        <p>This became more important as terrorism moved from local plots to national and international networks.</p>
        <p>Compared with the 1829 Metropolitan Police, modern policing is more specialised, intelligence-led and connected to national security.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the police need specialist units?
      </NodeRevisionPrompt>
    </>
  );
}
