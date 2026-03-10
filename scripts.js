const formulario = document.getElementById("cepForm")
const resultado = document.getElementById("resultado")

formulario.addEventListener("submit",async(evento)=>{
    evento.preventDefault();
    //sanitização de dados
    const cep = document.getElementById("cep").value.replace(/\D/g,"");
    if(cep.length!=8){
        alert("Você não atingiu a quantidade correta de caracteres");
        return;
    }
    resultado.innerHTML="Buscando..."
    try{
        const endereco = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await endereco.json();
        if(dados.error){
            resultado.innerHTML("CEP inválido");
        }else{
            resultado.innerHTML="Rua: "+dados.logradouro+"<br>"+"Bairro: "+dados.bairro+"<br>"+"Cidade: "+dados.localidade+"-"+dados.uf;
            const cidade = dados.localidade;
            const dadosGeo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=en&format=json&countryCode=BR`);
            const dadosGeoJson = await dadosGeo.json;
        }       
    }catch(error){
        resultado.innerHTML("Erro ao consultar o CEP")
    }
    
});