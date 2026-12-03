//Services
import { useEffect, useState } from "react";

//Styles
import "./DashboardContent.css";

// Components
import { CardService } from "../CardService/CardService";
import { CustomButton } from "../CustomButtom/CustomButton";
import { DashboardHeader } from "./DashboardHeader/DashboardHeader";
import useEmblaCarousel from "embla-carousel-react";
import { CardDetails } from "../CardDetails/CardDetails";
import Api from "../../services/Api";

export function DashBoardContent() {
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    dragFree: true,
  });

  const [showCardDetails, setShowCardDetails] = useState(false);
  const [dataAdCards, setDataAdCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    Api.get("/anuncios")
      .then((res) => {
        console.log(res.data);
        setDataAdCards(res.data);
      })
      .catch((error) => console.log(error.message));
  }, []);

  const handleClickDetails = (cardIsSelected) => {
    console.log('selected', cardIsSelected)

    setShowCardDetails(!showCardDetails);
    setSelectedCard(cardIsSelected);
  };

  return (
    <div className="dashboard-container">
      {showCardDetails && (
        <div className="backdrop-blur">
          <CardDetails onClose={() => setShowCardDetails(false)} data={selectedCard}/>
        </div>
      )}

      <DashboardHeader />
      <section>
        <h1 style={{ fontSize: "1.75rem" }}>
          Olá, fulano! O que você precisa hoje?{" "}
        </h1>
        <div className="service-categories">
          <CustomButton label={"Aulas particulares"} />
          <CustomButton label={"Beleza"} />
          <CustomButton label={"Aulas de múscia"} />
          <CustomButton label={"Aulas de múscia"} />
          <CustomButton label={"Aulas de múscia"} />
        </div>
        <div className="cards-container" ref={emblaRef}>
          <div className="cards-track">
            {dataAdCards.map((cardDetails) => (
              <CardService
                handleClickDetails={() => handleClickDetails(cardDetails)}
                key={cardDetails.id}
                data={cardDetails}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
