import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Industrial Era Overview",
  hook: "Industrial change moved people into towns, factories, and faster travel, which affected crime and policing.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Industrial Revolution changed Britain from a mainly rural, farming society into an urban, industrial one.",
          "The population of England and Wales rose from about 9.5 million in 1750 to about 41.5 million by 1900.",
          "Crowded towns, faster transport, higher taxes, richer trade, and new ideas all changed crime, policing, and punishment.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">A changing country</p>
        <p>In 1700 most people still lived in villages and worked on the land.</p>
        <p>By 1900, most people lived in towns and many worked in factories, workshops, mines, or transport.</p>
        <p>This made crime harder to control because people were less known to their neighbours and old local systems struggled in large towns.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Transport, trade, and crime</p>
        <p>Improved roads and stagecoaches helped highway robbery grow in the 1700s because more travellers carried valuables.</p>
        <p>Railways, better banking, and more organised patrols later helped highway robbery decline.</p>
        <p>High import duties kept smuggling profitable until duties were reduced, while enclosure and game laws kept poaching controversial.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Government and reform</p>
        <p>By the 19th century, more people accepted that government should intervene to improve order and living conditions.</p>
        <p>The Bloody Code declined because juries and reformers increasingly thought punishments should fit the crime.</p>
        <p>Robert Peel, Elizabeth Fry, John Howard, and professional policing show the shift towards organised, humanitarian reform.</p>
      </div>

      <NodeRevisionPrompt>
        Which mattered more for crime and punishment: urban growth, transport, or changing attitudes to reform?
      </NodeRevisionPrompt>
    </>
  );
}
