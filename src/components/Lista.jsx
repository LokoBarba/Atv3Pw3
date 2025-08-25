import Item from './Item';

function Lista() {
  return (
    <div>
      <h2>📽️ Minha Seleção <br/>(Não em ordem e também não são todos, foram os que consegui lembrar)</h2>
      <ul className="lista">
        <Item titulo="O Poderoso Chefão" diretor="Francis Ford Coppola" ano={1972} genero="Crime / Drama" />
        <Item titulo="Um Sonho de Liberdade" diretor="Frank Darabont" ano={1994} genero="Drama" />
        <Item titulo="O Resgate do Soldado Ryan" diretor="Steven Spielberg" ano={1998} genero="Guerra / Drama" />
        <Item titulo="Pulp Fiction" diretor="Quentin Tarantino" ano={1994} genero="Crime / Drama" />
        <Item titulo="O 13º Guerreiro" diretor="John McTiernan, Michael Crichton" ano={1999} genero="Aventura" />
        <Item titulo="Clube da Luta" diretor="David Fincher" ano={1999} genero="Drama / Suspense" />
        <Item titulo="Forrest Gump" diretor="Robert Zemeckis" ano={1994} genero="Drama / Romance" />
        <Item titulo="O Senhor dos Anéis: O Retorno do Rei" diretor="Peter Jackson" ano={2003} genero="Fantasia / Aventura" />
        <Item titulo="Star Wars: O Império Contra-Ataca" diretor="Irvin Kershner" ano={1980} genero="Ficção Científica" />
        <Item titulo="Matrix" diretor="Lana e Lilly Wachowski" ano={1999} genero="Ficção Científica / Ação" />
      </ul>
    </div>
  );
}

export default Lista;
