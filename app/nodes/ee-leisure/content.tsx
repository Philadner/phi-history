import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Leisure",
  hook: "Leisure in Elizabethan England ranged from violent sports to music, dance, and betting.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Football was rough and violent, especially for poor and lower class people.",
          "Bear baiting, bull baiting, and cock fighting were popular spectator sports.",
          "Music and dancing were enjoyed by all classes, but they did not mix socially.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Sports and betting</p>
        <p>Bear baiting drew rich and poor audiences, and Elizabeth I sometimes watched it herself.</p>
        <p>Cock fighting was also popular, although Puritans disliked it because it took place on Sundays.</p>
        <p>Football had few rules and could involve large crowds.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Music and dancing</p>
        <p>Wealthy families listened to lutes and harpsichords in their homes.</p>
        <p>Lower class people heard bagpipes and fiddles at fairs, markets, taverns, and churches.</p>
        <p>Dancing was popular, but upper and lower classes did not dance together.</p>
      </div>

      <NodeRevisionPrompt>
        What kinds of leisure did different classes enjoy in Elizabethan England?
      </NodeRevisionPrompt>
    </>
  );
}
