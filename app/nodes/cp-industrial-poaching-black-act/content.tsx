import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Poaching and the Black Act",
  hook: "Poor labourers often poached to feed their families, but the Black Act made it a capital crime.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Poaching remained illegal, but many people saw it as a social crime because it was linked to hunger, low wages, and unfair land laws.",
          "The Black Act of 1723 made many poaching offences capital crimes, especially if offenders were armed or disguised.",
          "Its repeal in 1823 shows changing attitudes: poaching stayed illegal, but death was increasingly seen as too harsh.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why people poached</p>
        <p>Many poachers were poor rural labourers who used rabbits, hares, deer, or pheasants to feed their families or add to low wages.</p>
        <p>Some small tenants hunted on land they worked, while some better-off poachers hunted for sport.</p>
        <p>Because enclosure reduced access to common land, many ordinary people thought poaching was understandable even when it broke the law.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The Black Act</p>
        <p>The Black Act was passed in 1723 after clashes between landowners and organised poachers.</p>
        <p>Anyone found armed, disguised, or with a blackened face in a hunting area could be treated as a serious criminal.</p>
        <p>It protected the property rights of wealthy landowners and made poaching part of the wider Bloody Code.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Change by 1823</p>
        <p>The Act was repealed in 1823, the same year as the Gaols Act.</p>
        <p>This did not make poaching legal, but it removed execution as a punishment.</p>
        <p>It is a useful example of the shift from harsh deterrence towards punishments that seemed more proportionate.</p>
      </div>

      <NodeRevisionPrompt>
        Why might a poor labourer, a landowner, and a judge have viewed poaching differently?
      </NodeRevisionPrompt>
    </>
  );
}
