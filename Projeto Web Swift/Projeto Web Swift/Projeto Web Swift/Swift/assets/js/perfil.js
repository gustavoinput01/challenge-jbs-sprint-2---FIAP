document.addEventListener('DOMContentLoaded', function () {
    // Seleciona os elementos da página
    const editButton = document.getElementById('edit-picture-btn');
    const fileInput = document.getElementById('file-input');
    const profilePicture = document.getElementById('profile-picture');

    // Verifica se todos os elementos necessários existem na página
    if (editButton && fileInput && profilePicture) {

        // Adiciona um evento de clique ao botão de edição
        editButton.addEventListener('click', function () {
            // Simula um clique no input de arquivo, que está escondido
            fileInput.click();
        });

        // Adiciona um evento que dispara quando um arquivo é selecionado
        fileInput.addEventListener('change', function (event) {
            // Pega o primeiro arquivo selecionado
            const file = event.target.files[0];

            // Se um arquivo foi selecionado, continua
            if (file) {
                // Cria uma URL temporária para a imagem selecionada
                const reader = new FileReader();
                reader.onload = function (e) {
                    // Atualiza a imagem de perfil com a nova imagem
                    profilePicture.src = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }
})