import PropTypes from "prop-types";

function Item({ titulo, diretor, ano, genero }) {
  return (
    <>
      <li className="item">
        <h3>{titulo}</h3>
        <p><strong>Diretor:</strong> {diretor}</p>
        <p><strong>Ano:</strong> {ano}</p>
        <p><strong>Gênero:</strong> {genero}</p>
      </li>
    </>
  );
}

Item.propTypes = {
  titulo: PropTypes.string.isRequired,
  diretor: PropTypes.string.isRequired,
  ano: PropTypes.number.isRequired,
  genero: PropTypes.string.isRequired,
};

export default Item;
