import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Norman Feudal System",
  hook: "The feudal system turned land into a system of loyalty, service, and control.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "William claimed ownership of all land in England.",
          "He granted land to loyal supporters in return for taxes, soldiers, and obedience.",
          "The system helped control people from the king down to peasants and serfs.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">King at the top</p>
        <p>William could not personally control every village.</p>
        <p>By claiming all land, he made everyone dependent on royal favour.</p>
        <p>This strengthened central authority after the Conquest.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Lords and knights</p>
        <p>Norman nobles received land in return for loyalty and military support.</p>
        <p>They provided knights, collected taxes, and enforced the king&apos;s rule locally.</p>
        <p>Many Anglo-Saxon nobles were replaced by Normans loyal to William.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Peasants and serfs</p>
        <p>Most people worked the land and owed labour or rent to their lord.</p>
        <p>Serfs were tied to the manor and could not freely leave.</p>
        <p>Running away challenged the lord&apos;s control and could make someone an outlaw.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Link to crime and punishment</p>
        <p>The feudal system made loyalty a legal and social duty.</p>
        <p>Rebellion, disobedience, and refusing service threatened the Norman hierarchy.</p>
        <p>This explains why William used harsh punishment to protect authority.</p>
      </div>

      <NodeRevisionPrompt>
        How did land ownership help William control crime, rebellion, and obedience?
      </NodeRevisionPrompt>
    </>
  );
}
