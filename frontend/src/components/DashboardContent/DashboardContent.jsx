//Services
import { useEffect, useMemo, useState } from "react";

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
  const [cardsCarouselRef] = useEmblaCarousel({
    align: "start",
    dragFree: true,
  });

  const [categoriesCarouselRef] = useEmblaCarousel({
    align: "start",
    dragFree: true,
  });

  const [showCardDetails, setShowCardDetails] = useState(false);
  const [dataAdCards, setDataAdCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategorie, setSelectedCategorie] = useState(null);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [adsRes, categoriesRes] = await Promise.all([
          Api.get("/anuncios"),
          Api.get("/categorias"),
        ]);

        console.log("lala", categoriesRes);

        setDataAdCards(adsRes.data);
        setCategories(categoriesRes.data);
      } catch {
        (error) => console.log(error.message);
      }
    }

    loadInitialData();
  }, []);

  const filteredAds = useMemo(() => {
    if (!selectedCategorie) {
      return dataAdCards;
    }

    const result = dataAdCards.filter((ad) =>
      ad.categories.some((item) => item.id_categorie === selectedCategorie),
    );

    return result;
  }, [dataAdCards, selectedCategorie]);

  const handleClickCategorie = (categorieIsSelected) => {
    setSelectedCategorie(categorieIsSelected);
  };

  const handleClickDetails = (cardIsSelected) => {
    setShowCardDetails(!showCardDetails);
    setSelectedCard(cardIsSelected);
  };

  return (
    <div className="dashboard-container">
      {showCardDetails && (
        <div className="backdrop-blur">
          <CardDetails
            onClose={() => setShowCardDetails(false)}
            data={selectedCard}
          />
        </div>
      )}

      <DashboardHeader />
      <section>
        <h1 style={{ fontSize: "1.75rem" }}>
          Olá, fulano! O que você precisa hoje?{" "}
        </h1>
        <div className="categories-container" ref={categoriesCarouselRef}>
          <div className="service-categories">
            {categories.map(({ id, name }) => (
              <CustomButton
                key={id}
                label={name}
                handleClick={() => handleClickCategorie(id)}
              />
            ))}
          </div>
        </div>
        <div className="cards-container" ref={cardsCarouselRef}>
          <div className="cards-track">
            {filteredAds.map((cardDetails) => (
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
