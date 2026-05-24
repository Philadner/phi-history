import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Community Policing",
  hook: "Modern policing is not only about arresting criminals. It also tries to prevent crime with local help.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Modern community policing focuses on prevention, trust and reassurance as well as arresting criminals.",
          "Neighbourhood Watch began in 1982 and revived the idea that local people could help reduce crime.",
          "PCSOs, created by the Police Reform Act 2002, gave neighbourhoods a visible uniformed presence without using full police officers for every task.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Crime prevention</p>
        <p>Crime Prevention Officers work with local people to stop crime before it happens.</p>
        <p>They advise on practical security such as locks, alarms, safer vehicles and protecting vulnerable targets.</p>
        <p>This reflects a modern belief that policing should prevent harm, not just punish offenders after a crime.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Local support</p>
        <p>Neighbourhood Watch was set up in 1982 after concern about rising crime in the early 1980s.</p>
        <p>It encouraged residents to watch out for each other&apos;s property, report crime trends and reduce fear of crime through community involvement.</p>
        <p>PCSOs provide a visible local presence, support victims and help tackle anti-social behaviour, but they do not have the full powers of police officers.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Continuity and change</p>
        <p>Community policing links back to tithings, hue and cry, night watchmen and town constables because local people still help enforce the law.</p>
        <p>The major change is that modern communities support trained professional police instead of being legally responsible for catching criminals themselves.</p>
      </div>

      <NodeRevisionPrompt>
        How do community-based methods help the police?
      </NodeRevisionPrompt>
    </>
  );
}
