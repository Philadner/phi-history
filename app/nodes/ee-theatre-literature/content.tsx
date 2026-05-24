import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Theatre and Literature",
  hook: "Books, poetry, and plays flourished as Elizabethan audiences wanted more entertainment.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Poetry and plays were the most popular forms of literature.",
          "Theatre grew quickly, with the Red Lion in Whitechapel as one early example.",
          "Audiences enjoyed Bible stories, saints&apos; stories, and secular comedies.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Literature</p>
        <p>History books, accounts of voyages, and tales about Drake were popular.</p>
        <p>Well educated people wrote poetry, and Elizabeth herself did too.</p>
        <p>Chaucer&apos;s Canterbury Tales also stayed popular.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Theatre</p>
        <p>Plays brought religious stories to life, but secular plays became more exciting for many people.</p>
        <p>Poor people could stand in the pit for a penny, while wealthy people paid more for seats.</p>
        <p>Theatre became a major part of Elizabethan life.</p>
      </div>

      <NodeRevisionPrompt>
        Why did theatre and literature become so popular in Elizabethan England?
      </NodeRevisionPrompt>
    </>
  );
}
