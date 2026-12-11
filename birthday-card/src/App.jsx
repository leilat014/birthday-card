import React, { useState } from "react";
// import "./GreetingCard.css";

export default function GreetingCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card-scene" onClick={() => setIsOpen(!isOpen)}>
      <div className={`card ${isOpen ? "is-open" : ""}`}>
        {/* Front Cover & Inside Left */}
        <div className="card-flap">
          <div className="card-front">
            <h2>Bonne Fête Papa!</h2>
          </div>
          <div className="card-inside-left"></div>
        </div>

        {/* Inside Right (Base of the card) */}
        <div className="card-inside-right">
          <h3>J'espere que tu a une super journée, et je t'aime beaucoup!</h3>
          <p>
            Je suis tres chanseuse d'avoir un super Papa, et j'espere que cette
            année sera plends de merveilleuse code ensemble!
          </p>
          <p className="signature">— Leila </p>
        </div>
      </div>
    </div>
  );
}
