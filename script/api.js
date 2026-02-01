document.getElementById('discordForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = document.getElementById('submitBtn');
    const status = document.getElementById('formStatus');
    const name = document.getElementById('senderName').value;
    const contact = document.getElementById('senderContact').value;
    const msg = document.getElementById('senderMsg').value;

    const webhookURL = "SUA_URL_DO_WEBHOOK_AQUI";

    if(webhookURL === "SUA_URL_DO_WEBHOOK_AQUI") {
        alert("Erro: Você precisa configurar a URL do Webhook no arquivo js/webhook.js");
        return;
    }

    const payload = {
        username: "Nexus Website Bot",
        avatar_url: "https://i.imgur.com/AfFp7pu.png",
        embeds: [
            {
                title: "🚀 Novo Contato Recebido",
                color: 5814783, 
                fields: [
                    { name: "👤 Nome", value: name, inline: true },
                    { name: "📱 Contato", value: contact, inline: true },
                    { name: "📝 Mensagem", value: msg }
                ],
                footer: { text: "Enviado via Website Nexus" },
                timestamp: new Date()
            }
        ]
    };

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    btn.disabled = true;

    fetch(webhookURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if(response.ok) {
            status.innerHTML = "Mensagem transmitida com sucesso!";
            status.style.color = "#00f3ff";
            document.getElementById('discordForm').reset();
        } else {
            status.innerHTML = "Erro na transmissão.";
            status.style.color = "red";
        }
    })
    .catch(error => {
        console.error('Error:', error);
        status.innerHTML = "Falha de conexão.";
    })
    .finally(() => {
        btn.innerHTML = 'ENVIAR DADOS <i class="fas fa-paper-plane"></i>';
        btn.disabled = false;
        setTimeout(() => { status.innerHTML = ""; }, 5000);
    });
});