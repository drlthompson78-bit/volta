import { Network, Wifi, Cpu, Cable } from "lucide-react";
import ServiceDetail from "@/components/ServiceDetail";
import hero from "@/assets/expertise-data.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const DataSmartBuilding = () => (
  <ServiceDetail
    eyebrow="Diensten"
    title="Gebouwautomatisering"
    intro="Slimme datasystemen en gebouwautomatisering die uw organisatie of woning toekomstbestendig maken — schaalbaar, veilig en eenvoudig te beheren."
    heroImage={hero}
    works={[
      { icon: Cable, title: "UTP-bekabeling", text: "Datacabling volgens de hoogste standaarden — categorie 6A en 7." },
      { icon: Network, title: "Netwerken", text: "Switches, routers en patchkasten netjes geïnstalleerd en gedocumenteerd." },
      { icon: Wifi, title: "WiFi-oplossingen", text: "Dekkende, snelle en veilige WiFi op kantoor of in huis — ook met meerdere accesspoints." },
      { icon: Cpu, title: "Domotica & smart home", text: "Slimme verlichting, klimaat en zonwering, te bedienen met één tikje of automatisch." },
    ]}
    steps={[
      { title: "Inventarisatie", text: "Wat heeft u nu, wat wilt u bereiken, en waar moet het naartoe groeien?" },
      { title: "Ontwerp", text: "Een netwerk- en systeemontwerp dat past bij uw situatie." },
      { title: "Installatie", text: "Strakke installatie en configuratie door gecertificeerde technici." },
      { title: "Beheer", text: "Optioneel beheer en monitoring zodat alles blijft draaien." },
    ]}
    projects={[
      { image: project2, title: "Smart home installatie", location: "Amersfoort" },
      { image: project1, title: "Kantoornetwerk", location: "Utrecht" },
      { image: project3, title: "Industrieel netwerk", location: "Nieuwegein" },
    ]}
  />
);

export default DataSmartBuilding;