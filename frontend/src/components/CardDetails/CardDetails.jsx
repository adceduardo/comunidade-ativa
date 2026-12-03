import "./CardDetails.css";
import { IoClose } from "react-icons/io5";
import { IoMdStar } from "react-icons/io";
import { CustomButton } from "../CustomButtom/CustomButton";
import { FiPlus } from "react-icons/fi";
import { AnimatedCard } from "../AnimatedCard/AnimatedCard";
import { FaHandshake } from "react-icons/fa6";

export function CardDetails({ onClose, data }) {
  const { title, credits, description, type, user, categories } = data;

  return (
    <>
      <AnimatedCard
        className={`animated-card card-details-container`}
        onClose={onClose}
      >
        {({ requestClose }) => (
          <>
            <div className="header">
              <h3>
                <span>{title}</span>
              </h3>
              <IoClose size={36} color="red" onClick={requestClose} />
            </div>
            <div className="content">
              <div className="card-info">
                <div className="card-categorie">
                  <>
                    <p
                      style={{
                        background: "var(--text-emphasis)",
                        color: "#000",
                      }}
                    >
                      {type === "DEMANDA" ? "PEDIDO" : type}
                    </p>
                    {categories.length > 0 &&
                      categories.map(({ id_origin, description }) => (
                        <p key={id_origin}>{description}</p>
                      ))}
                  </>
                </div>
                <div className="info-description-container">
                  <p className="description">{description}</p>
                  <p className="endereco">Local: Rua jetulio vargas 987</p>
                </div>
              </div>
              <div className="card-action">
                <div className="tags">
                  <div
                    className="tag"
                    style={{
                      color: "var(--text-highlight)",
                      fontSize: "var(--fs-xxl)",
                    }}
                  >
                    {credits} créditos
                  </div>
                  <div className="tag">
                    <p>
                      Autor: <span>{user}</span>
                    </p>
                    <div className="d-flex mt-1 gap-1">
                      <p>
                        {" "}
                        Avaliação: <span>5.8</span>
                      </p>
                      <IoMdStar size={20} />
                      <span>(134 avaliações)</span>
                    </div>
                  </div>
                </div>
                <div className="container-button">
                  <CustomButton label={"Socilitar Agendamento"} Icon={FiPlus} />
                  <CustomButton
                    label={"Negociar Valor"}
                    variant="secondary"
                    Icon={FaHandshake}
                    iconSize="20"
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </AnimatedCard>
    </>
  );
}
