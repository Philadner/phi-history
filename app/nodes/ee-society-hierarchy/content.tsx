import { NodeKeyPoints, NodeRevisionPrompt } from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan Society and Hierarchy",
  hook: "Elizabethan society had a strict order, and everyone knew their place.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Society was based on rank, land, and wealth, with the monarch at the top.",
          "Most people lived in the countryside and were yeomen, tenant farmers, labouring poor, or vagabonds.",
          "Town society was also based on wealth, with merchants and professionals above skilled and unskilled workers.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The countryside</p>
        <p>The nobility and gentry were above most ordinary people.</p>
        <p>Below them were yeomen, tenant farmers, and the landless poor.</p>
        <p>People were expected to show respect to those above them and care for those below.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Towns</p>
        <p>Merchants were near the top because they owned a lot of property and money.</p>
        <p>Professionals came next, then skilled workers, then unskilled workers and farmers.</p>
        <p>Wealth shaped status in towns just as land shaped status in the countryside.</p>
      </div>

      <NodeRevisionPrompt>
        Why did wealth and land decide where people stood in society?
      </NodeRevisionPrompt>
    </>
  );
}
