import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Saxon Law Enforcement",
  hook: "Anglo-Saxon law enforcement was a self-help system based on collective responsibility.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "There was no professional police force in Anglo-Saxon England.",
          "Every male over 12 had to join a tithing responsible for its members' behaviour.",
          "Hue and cry meant the whole village had to help chase a suspected criminal.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">No police</p>
        <figure className="image-card image-right">
          <img src="https://5kkjenlghairws8y.public.blob.vercel-storage.com/cp-home-bargains-policeman.jpeg" alt="No police in Anglo-Saxon England" />
        </figure>
        <p>The king made laws, but there was little day-to-day policing by government.</p>
        <p>Local people were expected to prevent crime, catch suspects, and bring them to court.</p>
        <p>This worked best in small villages where people knew each other well.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Tithings</p>
        <p>A tithing was a group of men responsible for each other&apos;s conduct.</p>
        <p>If one member broke the law, the others had to bring him to court.</p>
        <p>If they failed, the whole tithing could pay a fine.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Hue and cry</p>
        <p>When a crime was seen, the victim or witness raised the alarm.</p>
        <p>The whole village was expected to stop work and join the chase.</p>
        <p>If people refused to help, the village could be punished with a fine.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Strengths and weaknesses</p>
        <p>It was cheap, local, and used strong community pressure.</p>
        <p>It could fail if neighbours protected each other or if the suspect escaped the village.</p>
        <p>It shows continuity with later medieval systems because community responsibility remained important.</p>
      </div>

      <NodeRevisionPrompt>
        How effective was Anglo-Saxon law enforcement without a police force?
      </NodeRevisionPrompt>
    </>
  );
}
