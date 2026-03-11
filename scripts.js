const formulario = document.getElementById("cepForm");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit",async(evento)=>{
    evento.preventDefault();
    //sanitização de dados
    const cep = document.getElementById("cep").value.replace(/\D/g,"");
    if(cep.length!=8){
        alert("Você não colocou caracteres o suficiente!")
        return;
    }
    resultado.innerHTML="Buscando...";
    try{
        const endereco = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await endereco.json();
        //console.log(dados);
        if(dados.error){
            resultado.innerHTML("CEP inválido.");
        }else{
            const resultadoCep="Rua: "+dados.logradouro+"<br>"+"Bairro: "+dados.bairro+"<br>"+"Cidade: "+dados.localidade+"-"+dados.uf;
            const cidade = dados.localidade;

            const dadosGeo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json&countryCode=BR`);

            const dadosGeoJson = await dadosGeo.json();
            console.log(dadosGeoJson);
            if(dadosGeoJson.results && dadosGeoJson.results.length>0 ){
                const {latitude,longitude} = dadosGeoJson.results[0];
                //console.log(latitude);
                //console.log(longitude);
                const clima = await fetch(`//https://api.open-meteo.com/v1/forecast?latitude=-${latitude}&longitude=${longitude}&current_weather=true`);
                const climaJson = await clima.json();
            }else{
                console.log("Não entrou.")
            }
            resultado.innerHTML=resultadoCep;
        }
    }catch (error){
        resultado.innerHTML("Erro ao consultar o CEP")
        
    }

});

