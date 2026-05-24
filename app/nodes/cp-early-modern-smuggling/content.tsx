import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Smuggling",
  hook: "Smuggling grew because import duties made goods expensive, while many communities thought avoiding the tax was acceptable.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Import duties meant tax had to be paid on goods brought into England; smugglers avoided this tax and sold goods more cheaply.",
          "Smuggling was a social crime because many people knew it happened but protected it or bought the goods anyway.",
          "It was hard to stop because England had no professional police force and local communities often benefited from the trade.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why smuggling happened</p>
        <p>In the 17th century, the government charged import duties on goods brought into England from abroad.</p>
        <p>Smugglers avoided those duties, so imported items such as spirits, tobacco, tea, wine, lace, and other luxury goods could be sold for less.</p>
        <p>This mattered because customs duties were an important source of government income before modern income tax.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">A social crime</p>
        <p>Smuggling was illegal, but many ordinary people did not view it in the same way as theft or murder.</p>
        <p>Buyers wanted cheaper goods, coastal communities could earn money from unloading or hiding cargo, and witnesses often stayed silent.</p>
        <p>That made smuggling similar to poaching: both were crimes in law but were often tolerated locally.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it was hard to stop</p>
        <p>Early modern law enforcement still relied on constables, watchmen, customs officers, and local cooperation rather than a professional police force.</p>
        <p>Long coastlines, secret landing places, and community support made detection difficult.</p>
        <p>For GCSE answers, smuggling is useful evidence that the state was passing more laws but still struggled to enforce them.</p>
      </div>

      <NodeRevisionPrompt>
        Why did smuggling become popular in the seventeenth century?
      </NodeRevisionPrompt>
    </>
  );
}
