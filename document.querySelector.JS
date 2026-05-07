document.querySelector('.logo').addEventListener('click', function(e) {
    // Impede que a página pule para o topo (ação padrão do link #)
    e.preventDefault(); 
    // Adiciona ou remove a classe 'logo-grande' do elemento <a>
    this.classList.toggle('logo-grande');
});