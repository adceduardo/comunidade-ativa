//Styles
import "./CardService.css";

//Icons
import { DiYii } from "react-icons/di";

//Components
import { CustomButton } from "../CustomButtom/CustomButton";
import { FiPlus } from "react-icons/fi";

export function CardService({ handleClickDetails, data }) {
  const { title, credits, description, user, categories, type } = data;

  return (
    <div className="card">
      <DiYii size={30} className="card-ornament" />
      <div className="card-categorie">
        <>
          <p style={{ background: "var(--text-emphasis)", color: "#000" }}>
            {type === "DEMANDA" ? "PEDIDO" : type}
          </p>
          {categories.length > 0 &&
            categories.map(({ id_origin, description }) => (
              <p key={id_origin}>{description}</p>
            ))}
        </>
      </div>
      <div className="card-content">
        <div className="card-presentation">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <hr></hr>
        <p>
          {user} <span>(Avaliação: 4.8)</span>
        </p>
        <p className="price">{credits} créditos</p>
      </div>
      <CustomButton
        label={"Detalhes"}
        style={{ width: "100%", marginTop: "auto" }}
        Icon={FiPlus}
        handleClick={handleClickDetails}
      />
    </div>
  );
}
