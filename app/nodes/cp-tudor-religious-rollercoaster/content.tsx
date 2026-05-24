import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Tudor Religious Rollercoaster",
  hook: "Religion changed again and again under the Tudor and early Stuart rulers.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Henry VIII, Edward VI, Mary I, Elizabeth I and James I all changed religion in different ways.",
          "England switched between Protestant and Catholic rule, creating fear, confusion and religious crime.",
          "The changes made heresy and treason central to crime and punishment in Tudor and early Stuart England.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Henry and Edward</p>
        <p>Henry VIII broke from Rome and created the Church of England with the monarch as its head.</p>
        <p>Edward VI was raised Protestant, and his protectors made worship more Protestant: English services, plainer churches and married priests.</p>
        <p>This meant ordinary people had to adapt quickly to new rules about worship and belief.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Mary and Elizabeth</p>
        <p>Mary I reversed Edward&apos;s changes and restored Catholicism.</p>
        <p>She banned English Bibles and services, removed married priests, and burned Protestant heretics, earning the nickname Bloody Mary.</p>
        <p>Elizabeth I then restored Protestantism in 1559 but used a compromise settlement to reduce tension.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">James I</p>
        <p>James I ruled after Elizabeth died in 1603.</p>
        <p>Many Catholics hoped he would allow more freedom, but pressure on Catholics continued.</p>
        <p>In 1605, the Gunpowder Plot failed when Catholic conspirators tried to kill James and Parliament.</p>
        <p>Religious conflict therefore did not end with the Tudors; it continued into Stuart England and kept treason in the spotlight.</p>
      </div>

      <NodeRevisionPrompt>
        Why did religion stay such a big source of conflict in Tudor England?
      </NodeRevisionPrompt>
    </>
  );
}
