import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Heresy and Treason",
  hook: "Religious change made heresy and treason much more serious in the Early Modern period.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Heresy was religious belief against the official Church; treason was a crime against the monarch.",
          "Henry VIII's break with Rome linked the monarch's authority to the Church of England.",
          "As the official religion changed, religious disobedience could become both heresy and treason.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Religious change</p>
        <p>Henry VIII changed the English Church during the 1530s by breaking from the Pope and making the monarch head of the Church in England.</p>
        <p>Edward VI then pushed Protestantism further, Mary I restored Catholicism, and Elizabeth I restored a Protestant settlement.</p>
        <p>These swings made religion closely linked to loyalty, politics and state power.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Heresy and treason</p>
        <p>Heresy was seen as a crime against the Church and against God.</p>
        <p>Treason was a crime against the king or queen.</p>
        <p>Once the monarch controlled the Church, refusing the official religion could be treated as an attack on royal authority as well as a religious offence.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Punishment</p>
        <p>Heretics could be burnt at the stake, though many recanted by publicly stating they had changed their beliefs.</p>
        <p>Treason was punished even more brutally, often by hanging, drawing and quartering for men convicted of high treason.</p>
        <p>The Gunpowder Plot of 1605 is a key example: Catholic plotters who tried to kill James I and Parliament were convicted of treason and executed.</p>
      </div>

      <NodeRevisionPrompt>
        Why did heresy and treason become linked in the Early Modern period?
      </NodeRevisionPrompt>
    </>
  );
}
