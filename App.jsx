import { useState } from "react";
import "./App.css";

function App() {
  const [formValores, setFormValores] = useState({
    nome: "",
    cpf: "",
    idade: "",
  });

  const handleChange = (e) => {
    setFormValores({
      ...formValores,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Dados enviados:", formValores);

      const response = await fetch(
        "http://localhost:3000/cadastrarPessoa",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formValores),
        }
      );

      const json = await response.json();

      if (response.ok) {
        alert(json.mensagem);

        setFormValores({
          nome: "",
          cpf: "",
          idade: "",
        });
      } else {
        alert(json.erro);
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao conectar com o servidor");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Cadastro de Pessoas</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="nome"
            placeholder="Digite o nome"
            value={formValores.nome}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="cpf"
            placeholder="Digite o CPF"
            value={formValores.cpf}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="idade"
            placeholder="Digite a idade"
            value={formValores.idade}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Cadastrar
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;