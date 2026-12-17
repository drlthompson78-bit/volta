import { Cable, Lightbulb, Building2, Wrench } from "lucide-react";
import ServiceDetail from "@/components/ServiceDetail";
import hero from "@/assets/expertise-elektro.jpg";
import project1 from "@/assets/project-1.jpg";
import project3 from "@/assets/project-3.jpg";
import project2 from "@/assets/project-2.jpg";

const Elektrotechniek = () => (
  <ServiceDetail
    eyebrow="Diensten"
    title="Elektrotechniek"
    intro="Van groepenkast tot complete installatie: Volta Connection ontwerpt, installeert en onderhoudt elektrotechnische systemen volgens de laatste NEN-normen."
    heroImage={hero}
    works={[
      { icon: Cable, title: "Groepenkasten & bekabeling", text: "Nieuwe of vernieuwde groepenkasten, complete elektrische bekabeling en aardlekbeveiliging." },
      { icon: Lightbulb, title: "Verlichting", text: "Energiezuinige LED-verlichting voor binnen en buiten, inclusief lichtplan en sturing." },
      { icon: Building2, title: "Nieuwbouw & renovatie", text: "Complete elektrotechnische installaties voor woningen, kantoren en bedrijfspanden." },
      { icon: Wrench, title: "Onderhoud", text: "Preventief onderhoud zodat uw installatie veilig en betrouwbaar blijft functioneren." },
    ]}
    steps={[
      { title: "Intake", text: "We bespreken uw wensen en bekijken de situatie ter plaatse." },
      { title: "Ontwerp & offerte", text: "Heldere offerte met technisch ontwerp en planning." },
      { title: "Uitvoering", text: "Vakkundige installatie door onze eigen monteurs." },
      { title: "Oplevering", text: "Test, certificering en uitleg — daarna jaren zorgeloos." },
    ]}
    projects={[
      { image: project1, title: "Kantoorrenovatie", location: "Utrecht" },
      { image: project3, title: "Industriële installatie", location: "Nieuwegein" },
      { image: project2, title: "Woninginstallatie", location: "Amersfoort" },
    ]}
  />
);

export default Elektrotechniek;