// Dados dos jogadores
const jogadores = [
    {
      id: 1,
      nome: "Michael Jordan",
      apelido: "His Airness",
      posicao: "Ala-armador",
      anos: "1984-2003",
      titulos: 6,
      mvps: 5,
      pontos: "30.1 PPG",
      descricao:
        "Considerado por muitos como o maior jogador de todos os tempos, Jordan revolucionou o basquete com sua competitividade feroz e momentos clutch inesquecíveis.",
      conquistas: ["6x Campeão da NBA", "5x MVP da NBA", "14x All-Star", "10x Líder em pontuação"],
      curiosidades:
        "Jordan foi cortado do time de basquete do ensino médio, o que o motivou a se tornar o melhor jogador da história.",
      legado:
        "Transformou o basquete em um fenômeno global e criou a marca Jordan, que ainda hoje é referência no esporte.",
    },
    {
      id: 2,
      nome: "LeBron James",
      apelido: "The King",
      posicao: "Ala",
      anos: "2003-presente",
      titulos: 4,
      mvps: 4,
      pontos: "27.2 PPG",
      descricao:
        "O jogador mais completo da história, LeBron combina físico excepcional com QI de basquete incomparável e longevidade impressionante.",
      conquistas: ["4x Campeão da NBA", "4x MVP da NBA", "19x All-Star", "Maior pontuador da história da NBA"],
      curiosidades: "Foi direto do ensino médio para a NBA e se tornou o maior pontuador da história da liga em 2023.",
      legado:
        "Além do basquete, é um ativista social e empresário de sucesso, usando sua plataforma para causas importantes.",
    },
    {
      id: 3,
      nome: "Kareem Abdul-Jabbar",
      apelido: "The Captain",
      posicao: "Pivô",
      anos: "1969-1989",
      titulos: 6,
      mvps: 6,
      pontos: "24.6 PPG",
      descricao:
        "Dono do famoso 'skyhook', Kareem dominou a NBA por duas décadas e foi o maior pontuador da história por 39 anos.",
      conquistas: ["6x Campeão da NBA", "6x MVP da NBA", "19x All-Star", "2x MVP das Finais"],
      curiosidades:
        "Seu 'skyhook' era considerado um arremesso impossível de ser bloqueado devido à sua altura e técnica perfeita.",
      legado:
        "Pioneiro na luta pelos direitos civis e um intelectual respeitado, escreveu vários livros sobre história e cultura.",
    },
    {
      id: 4,
      nome: "Magic Johnson",
      apelido: "Magic",
      posicao: "Armador",
      anos: "1979-1996",
      titulos: 5,
      mvps: 3,
      pontos: "19.5 PPG",
      descricao:
        "O armador mais alto da história revolucionou a posição com sua visão de jogo excepcional e carisma contagiante.",
      conquistas: ["5x Campeão da NBA", "3x MVP da NBA", "12x All-Star", "3x MVP das Finais"],
      curiosidades: "Com 2,06m, era o armador mais alto da NBA e podia jogar em qualquer posição quando necessário.",
      legado: "Transformou o Los Angeles Lakers na 'Showtime' e se tornou um empresário de sucesso após se aposentar.",
    },
  ]
  
  // Função para criar o HTML de um jogador
  function criarCardJogador(jogador) {
    return `
          <div class="player-card">
              <div class="player-header">
                  <div class="player-meta">
                      <span class="position-badge">${jogador.posicao}</span>
                      <span class="years">📅 ${jogador.anos}</span>
                  </div>
                  <h3 class="player-name">${jogador.nome}</h3>
                  <p class="player-nickname">"${jogador.apelido}"</p>
              </div>
              
              <div class="player-content">
                  <div class="stats-grid">
                      <div class="stat-item">
                          <span class="stat-number">🏆 ${jogador.titulos}</span>
                          <span class="stat-label">Títulos NBA</span>
                      </div>
                      <div class="stat-item">
                          <span class="stat-number">🏅 ${jogador.mvps}</span>
                          <span class="stat-label">MVPs</span>
                      </div>
                      <div class="stat-item">
                          <span class="stat-number">⭐ ${jogador.pontos}</span>
                          <span class="stat-label">Média PPG</span>
                      </div>
                  </div>
                  
                  <p class="player-description">${jogador.descricao}</p>
                  
                  <div class="achievements-section">
                      <h4 class="achievements-title">🏆 Principais Conquistas</h4>
                      <div class="achievements-grid">
                          ${jogador.conquistas
                            .map((conquista) => `<div class="achievement-badge">${conquista}</div>`)
                            .join("")}
                      </div>
                  </div>
                  
                  <div class="curiosity-box">
                      <h4 class="curiosity-title">💡 Você Sabia?</h4>
                      <p class="curiosity-text">${jogador.curiosidades}</p>
                  </div>
                  
                  <div class="legacy-section">
                      <h4 class="legacy-title">🏆 Legado</h4>
                      <p class="legacy-text">${jogador.legado}</p>
                  </div>
              </div>
          </div>
      `
  }
  
  // Função para renderizar todos os jogadores
  function renderizarJogadores() {
    const playersGrid = document.getElementById("playersGrid")
    if (playersGrid) {
      playersGrid.innerHTML = jogadores.map((jogador) => criarCardJogador(jogador)).join("")
    }
  }
  
  // Função para adicionar interatividade ao botão do footer
  function adicionarInteratividade() {
    const footerButton = document.querySelector(".footer-button")
    if (footerButton) {
      footerButton.addEventListener("click", () => {
        alert(
          "🏀 Obrigado por explorar as lendas do basquete! Continue acompanhando a NBA para mais histórias incríveis.",
        )
      })
    }
  }
  
  // Inicializar o site quando o DOM estiver carregado
  document.addEventListener("DOMContentLoaded", () => {
    renderizarJogadores()
    adicionarInteratividade()
  })
  
  // Função para scroll suave (caso queira adicionar navegação)
  function scrollSuave(elemento) {
    document.querySelector(elemento).scrollIntoView({
      behavior: "smooth",
    })
  }
  