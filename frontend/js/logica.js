const API_URL = 'http://localhost:3000';

document.getElementById("cadastroForm").addEventListener('submit', async function(e){
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const endereco = document.getElementById("endereco").value.trim();

    const pet = document.getElementById("pet_nome").value.trim();
    const especie = document.getElementById("especie").value.trim();
    const raca = document.getElementById("raca").value.trim();
    const data = document.getElementById("data").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (!nome || !email || !telefone || !cpf || !endereco || !pet || !especie || !raca || !data) {
        alert("Todos os campos (exceto observações) são obrigatórios!");
        return;
    } 

    try {
        const respDono = await fetch(`${API_URL}/dono`, {
            method: "POST",
            headers:  { "Content-Type": "application/json" },
            body: JSON.stringify({
                nome_completo: nome, 
                email,
                telefone,
                cpf,
                endereco
            })
        });

        const donoData = await respDono.json();

        if (!respDono.ok) {
            alert(donoData.error || "Erro ao cadastrar dono");
            return;
        }

        const donoId = donoData.id; 
        const respPet = await fetch(`${API_URL}/pet`, {
            method: "POST",
            headers:  { "Content-Type": "application/json" },
            body: JSON.stringify({
                pet_nome: pet,
                especie,
                raca,
                data_nascimento: data,
                observacoes: descricao || "",
                fk_dono_id: donoId 
            })
        });

        const petData = await respPet.json();

        if (!respPet.ok) {
            alert(petData.error || "Erro ao cadastrar pet");
            return;
        }

        alert("Cadastro realizado com sucesso!");
        this.reset();

    } catch (err) {
        alert("Erro ao conectar com o servidor. Por favor tente novamente");
        console.error(err);
    }
});
