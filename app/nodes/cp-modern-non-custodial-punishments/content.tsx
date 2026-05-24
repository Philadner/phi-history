import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Non-custodial Punishments",
  hook: "Not every offender went to prison. Modern courts often used punishment in the community instead.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Non-custodial punishments punish offenders without sending them to prison.",
          "Probation, suspended sentences, parole, community service, ASBOs, tagging and rehabilitation orders gave courts more flexible choices.",
          "They were designed to reduce prison use, supervise offenders and tackle causes of crime such as addiction.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Probation and support</p>
        <p>Probation began in 1907 and required offenders to meet regularly with a probation officer.</p>
        <p>This kept offenders in the community while giving them supervision and support.</p>
        <p>For young offenders, Youth Attendance Centres from 1948 offered weekly or daily sessions that taught basic life skills.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Alternatives to custody</p>
        <p>Birching was abolished in 1962, showing a move away from corporal punishment.</p>
        <p>Suspended sentences and parole were introduced in 1967, and community service began in 1972 with offenders completing 40 to 300 hours of unpaid work.</p>
        <p>These punishments still restricted freedom, but they avoided the cost and disruption of prison.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Tagging and behaviour orders</p>
        <p>Electronic tagging in the 1990s allowed curfews and movement restrictions to be monitored.</p>
        <p>ASBOs from 2000 restricted where a person could go and who they could contact, targeting anti-social behaviour before it became more serious crime.</p>
        <p>Rehabilitation for drug and alcohol addiction also reflected the modern belief that punishment should address causes of offending.</p>
      </div>

      <NodeRevisionPrompt>
        Why did punishment move away from prison for some offenders?
      </NodeRevisionPrompt>
    </>
  );
}
