import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Leisure",
  hook: "Leisure mixed violence, music, and performance, but class still shaped who enjoyed what.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Football was rough, violent, and mostly linked with poor and lower class people.",
          "Bear baiting, bull baiting, and cock fighting drew large crowds and were hugely popular.",
          "Music and dancing were enjoyed by all classes, but people still kept their distance socially.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Sport and spectacle</p>
        <p>Football had very few rules: players could trip each other up, the ball could be carried, and huge numbers of people might join in.</p>
        <p>Bear baiting and bull baiting were major spectator sports, and Elizabeth I is said to have enjoyed bear baiting herself.</p>
        <p>Cock fighting was also common, but Puritans hated it, especially when it happened on Sundays.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Music and dancing</p>
        <p>Wealthy families listened to lutes and harpsichords in their homes, often hiring musicians for meals or parties.</p>
        <p>Lower class people heard bagpipes and fiddles at fairs, markets, taverns, and churches.</p>
        <p>Dancing was popular in every class, but upper and lower class people did not dance together.</p>
      </div>

      <NodeRevisionPrompt>
        What kinds of leisure did different classes enjoy in Elizabethan England?
      </NodeRevisionPrompt>
    </>
  );
}
