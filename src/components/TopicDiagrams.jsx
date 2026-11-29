import React from 'react';

export function TopicDiagram({ type }) {
  if (type === 'von_neumann') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama 1: Arquitetura de Von Neumann e Barramentos</div>
        <svg viewBox="0 0 760 330" className="topic-svg" role="img" aria-label="Arquitetura de Von Neumann">
          {/* CPU Box */}
          <rect x="20" y="20" width="270" height="210" rx="12" fill="rgba(37, 99, 235, 0.08)" stroke="#3b82f6" strokeWidth="2" />
          <text x="155" y="46" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="14">CPU (Processador)</text>

          {/* UC */}
          <rect x="40" y="64" width="230" height="44" rx="8" fill="var(--bg-secondary)" stroke="#60a5fa" strokeWidth="1.5" />
          <text x="155" y="84" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Unidade de Controle (UC)</text>
          <text x="155" y="100" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Busca, decodifica e coordena instruções</text>

          {/* ULA */}
          <rect x="40" y="118" width="230" height="44" rx="8" fill="var(--bg-secondary)" stroke="#60a5fa" strokeWidth="1.5" />
          <text x="155" y="138" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">ULA (Unidade Lógica e Aritmética)</text>
          <text x="155" y="154" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Cálculos (+, -, *, /) e comparações (AND, OR)</text>

          {/* Registradores */}
          <rect x="40" y="172" width="230" height="44" rx="8" fill="var(--bg-secondary)" stroke="#60a5fa" strokeWidth="1.5" />
          <text x="155" y="192" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Registradores (PC, IR, MAR, MDR, AC)</text>
          <text x="155" y="208" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Memória interna ultrarrápida (volátil)</text>

          {/* Buses */}
          <line x1="290" y1="75" x2="470" y2="75" stroke="#10b981" strokeWidth="3" />
          <polygon points="470,75 460,70 460,80" fill="#10b981" />
          <text x="380" y="67" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="11">Barramento de Endereços (Unidirecional)</text>

          <line x1="300" y1="125" x2="460" y2="125" stroke="#3b82f6" strokeWidth="3" />
          <polygon points="290,125 300,120 300,130" fill="#3b82f6" />
          <polygon points="470,125 460,120 460,130" fill="#3b82f6" />
          <text x="380" y="117" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="11">Barramento de Dados (Bidirecional)</text>

          <line x1="300" y1="175" x2="460" y2="175" stroke="#f59e0b" strokeWidth="3" />
          <polygon points="290,175 300,170 300,180" fill="#f59e0b" />
          <polygon points="470,175 460,170 460,180" fill="#f59e0b" />
          <text x="380" y="167" textAnchor="middle" fill="#f59e0b" fontWeight="700" fontSize="11">Barramento de Controle (Bidirecional)</text>

          {/* Memory Box */}
          <rect x="470" y="20" width="270" height="110" rx="12" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="2" />
          <text x="605" y="48" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="14">Memória Principal (RAM)</text>
          <text x="605" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5">Armazena DADOS e INSTRUÇÕES juntos</text>
          <text x="605" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">(Mesmo espaço de endereçamento)</text>
          <text x="605" y="112" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Diferença da Harvard: lá são separados</text>

          {/* I/O Box */}
          <rect x="470" y="150" width="270" height="80" rx="12" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" strokeWidth="2" />
          <text x="605" y="178" textAnchor="middle" fill="#f59e0b" fontWeight="700" fontSize="14">Entrada e Saída (E/S)</text>
          <text x="605" y="200" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5">Controladores, Periféricos e SSD/HDD</text>
          <text x="605" y="218" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Comunicação via DMA ou Interrupções</text>

          {/* Cycle Footer */}
          <rect x="20" y="252" width="720" height="60" rx="10" fill="var(--bg-secondary)" stroke="var(--border-light)" strokeWidth="1.5" />
          <text x="380" y="275" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Ciclo de Instrução (Fetch - Decode - Execute)</text>
          <text x="380" y="296" textAnchor="middle" fill="var(--text-muted)" fontSize="11">1. Busca (PC aponta endereço)  →  2. Decodificação (UC interpreta IR)  →  3. Execução (ULA/Memória)  →  4. Armazenamento</text>
        </svg>
      </div>
    );
  }

  if (type === 'hierarquia_memoria') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama 2: Pirâmide da Hierarquia de Memórias</div>
        <svg viewBox="0 0 760 300" className="topic-svg" role="img" aria-label="Pirâmide da Hierarquia de Memórias">
          {/* Left Arrow: Velocidade & Custo */}
          <line x1="65" y1="255" x2="65" y2="38" stroke="#10b981" strokeWidth="3" />
          <polygon points="65,25 59,40 71,40" fill="#10b981" />
          <text x="65" y="18" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="11">+ RÁPIDA / + CARA</text>

          {/* Right Arrow: Capacidade */}
          <line x1="695" y1="35" x2="695" y2="252" stroke="#3b82f6" strokeWidth="3" />
          <polygon points="695,265 689,250 701,250" fill="#3b82f6" />
          <text x="695" y="285" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="11">+ CAPACIDADE / - CUSTO por bit</text>

          {/* Level 1: Registradores */}
          <polygon points="380,25 305,78 455,78" fill="rgba(239, 68, 68, 0.18)" stroke="#ef4444" strokeWidth="2" />
          <text x="380" y="62" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="11.5">Registradores</text>
          <text x="530" y="60" fill="var(--text-muted)" fontSize="11">Dentro da CPU • Bytes • Volátil</text>

          {/* Level 2: Cache */}
          <polygon points="300,84 460,84 505,138 255,138" fill="rgba(245, 158, 11, 0.16)" stroke="#f59e0b" strokeWidth="2" />
          <text x="380" y="110" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Memória Cache (L1, L2, L3)</text>
          <text x="380" y="127" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">SRAM (Estática) • KB a MB • Volátil</text>

          {/* Level 3: Memória Principal */}
          <polygon points="250,144 510,144 555,198 205,198" fill="rgba(59, 130, 246, 0.16)" stroke="#3b82f6" strokeWidth="2" />
          <text x="380" y="170" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Memória Principal (RAM)</text>
          <text x="380" y="187" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">DRAM (DDR4 / DDR5) • GB • Volátil</text>

          {/* Level 4: Secundária */}
          <polygon points="200,204 560,204 615,264 145,264" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981" strokeWidth="2" />
          <text x="380" y="232" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Armazenamento Secundário (SSD NVMe / SATA / HDD)</text>
          <text x="380" y="250" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Não Volátil • GB a TB • Memória Virtual (Swap/Pagefile)</text>
        </svg>
      </div>
    );
  }

  if (type === 'perifericos') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama 3: Classificação de Periféricos (Entrada, Saída e E/S)</div>
        <svg viewBox="0 0 760 210" className="topic-svg" role="img" aria-label="Classificação de Periféricos">
          {/* Entrada */}
          <rect x="15" y="20" width="230" height="170" rx="10" fill="rgba(59, 130, 246, 0.1)" stroke="#3b82f6" strokeWidth="2" />
          <text x="130" y="46" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="13">Entrada (Input)</text>
          <text x="130" y="66" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Enviam dados PARA o computador</text>
          <text x="35" y="95" fill="var(--text-primary)" fontSize="11.5">• Teclado e Mouse</text>
          <text x="35" y="116" fill="var(--text-primary)" fontSize="11.5">• Scanner e Leitor Biométrico</text>
          <text x="35" y="137" fill="var(--text-primary)" fontSize="11.5">• Microfone e Webcam</text>
          <text x="35" y="158" fill="var(--text-primary)" fontSize="11.5">• Mesa Digitalizadora / Joypad</text>

          {/* Híbridos E/S */}
          <rect x="265" y="20" width="230" height="170" rx="10" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="2" />
          <text x="380" y="46" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="13">Entrada e Saída (Híbridos)</text>
          <text x="380" y="66" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Enviam E recebem dados</text>
          <text x="285" y="95" fill="var(--text-primary)" fontSize="11.5">• Tela Sensível ao Toque (Touch)</text>
          <text x="285" y="116" fill="var(--text-primary)" fontSize="11.5">• Impressora Multifuncional</text>
          <text x="285" y="137" fill="var(--text-primary)" fontSize="11.5">• Pendrive, HD/SSD Externo</text>
          <text x="285" y="158" fill="var(--text-primary)" fontSize="11.5">• Placa de Rede (NIC) / Modem</text>

          {/* Saída */}
          <rect x="515" y="20" width="230" height="170" rx="10" fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="2" />
          <text x="630" y="46" textAnchor="middle" fill="#f59e0b" fontWeight="700" fontSize="13">Saída (Output)</text>
          <text x="630" y="66" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Exibem dados DO computador</text>
          <text x="535" y="95" fill="var(--text-primary)" fontSize="11.5">• Monitor (sem touch) e Projetor</text>
          <text x="535" y="116" fill="var(--text-primary)" fontSize="11.5">• Impressora (comum) e Plotter</text>
          <text x="535" y="137" fill="var(--text-primary)" fontSize="11.5">• Caixas de Som e Fone (s/ mic)</text>
          <text x="535" y="158" fill="var(--text-primary)" fontSize="11.5">• Óculos VR (apenas display)</text>
        </svg>
      </div>
    );
  }

  if (type === 'instalacao_manutencao') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama: Sequência de Inicialização (Boot) e Particionamento</div>
        <svg viewBox="0 0 760 220" className="topic-svg" role="img" aria-label="Sequência de Boot">
          {/* Step 1 */}
          <rect x="15" y="30" width="130" height="80" rx="10" fill="rgba(59, 130, 246, 0.1)" stroke="#3b82f6" strokeWidth="2" />
          <text x="80" y="55" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="12">1. Energia & POST</text>
          <text x="80" y="75" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Autoteste de RAM,</text>
          <text x="80" y="90" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">CPU e Vídeo (Beeps)</text>

          <line x1="145" y1="70" x2="165" y2="70" stroke="var(--text-muted)" strokeWidth="2" />
          <polygon points="168,70 160,66 160,74" fill="var(--text-muted)" />

          {/* Step 2 */}
          <rect x="168" y="30" width="135" height="80" rx="10" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="2" />
          <text x="235" y="55" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="12">2. BIOS / UEFI</text>
          <text x="235" y="75" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Lê ordem de boot e</text>
          <text x="235" y="90" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Secure Boot (UEFI)</text>

          <line x1="303" y1="70" x2="323" y2="70" stroke="var(--text-muted)" strokeWidth="2" />
          <polygon points="326,70 318,66 318,74" fill="var(--text-muted)" />

          {/* Step 3 */}
          <rect x="326" y="30" width="135" height="80" rx="10" fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="2" />
          <text x="393" y="55" textAnchor="middle" fill="#f59e0b" fontWeight="700" fontSize="12">3. MBR ou GPT</text>
          <text x="393" y="75" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Localiza Bootloader</text>
          <text x="393" y="90" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">(GRUB / Win Boot Mgr)</text>

          <line x1="461" y1="70" x2="481" y2="70" stroke="var(--text-muted)" strokeWidth="2" />
          <polygon points="484,70 476,66 476,74" fill="var(--text-muted)" />

          {/* Step 4 */}
          <rect x="484" y="30" width="125" height="80" rx="10" fill="rgba(139, 92, 246, 0.1)" stroke="#8b5cf6" strokeWidth="2" />
          <text x="546" y="55" textAnchor="middle" fill="#8b5cf6" fontWeight="700" fontSize="12">4. Kernel SO</text>
          <text x="546" y="75" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Carrega drivers e</text>
          <text x="546" y="90" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">monta sistemas arq.</text>

          <line x1="609" y1="70" x2="629" y2="70" stroke="var(--text-muted)" strokeWidth="2" />
          <polygon points="632,70 624,66 624,74" fill="var(--text-muted)" />

          {/* Step 5 */}
          <rect x="632" y="30" width="113" height="80" rx="10" fill="rgba(239, 68, 68, 0.1)" stroke="#ef4444" strokeWidth="2" />
          <text x="688" y="55" textAnchor="middle" fill="#ef4444" fontWeight="700" fontSize="12">5. Serviços</text>
          <text x="688" y="75" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">systemd / Serviços</text>
          <text x="688" y="90" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">e Tela de Login</text>

          {/* Comparison footer */}
          <rect x="15" y="130" width="730" height="72" rx="10" fill="var(--bg-secondary)" stroke="var(--border-light)" strokeWidth="1.5" />
          <text x="380" y="154" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">MBR (Legado / BIOS) vs. GPT (Moderno / UEFI)</text>
          <text x="380" y="174" textAnchor="middle" fill="var(--text-muted)" fontSize="11">• MBR: até 4 partições primárias, discos de até 2 TB, sem redundância da tabela de partições.</text>
          <text x="380" y="191" textAnchor="middle" fill="var(--text-muted)" fontSize="11">• GPT: até 128 partições (Windows), discos &gt; 2 TB (Zettabytes), cópia de segurança da tabela + CRC32 + Secure Boot.</text>
        </svg>
      </div>
    );
  }

  if (type === 'windows_linux') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama: Permissões Linux (chmod) e Hierarquia de Diretórios (FHS)</div>
        <svg viewBox="0 0 760 230" className="topic-svg" role="img" aria-label="Permissões Linux e Diretórios">
          {/* Left: chmod */}
          <rect x="15" y="18" width="355" height="194" rx="10" fill="rgba(37, 99, 235, 0.08)" stroke="#3b82f6" strokeWidth="2" />
          <text x="192" y="42" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="13">Permissões Octais no Linux (chmod)</text>

          <rect x="30" y="56" width="100" height="44" rx="6" fill="var(--bg-secondary)" stroke="#60a5fa" />
          <text x="80" y="75" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Dono (u)</text>
          <text x="80" y="91" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="11">rwx = 4+2+1 = 7</text>

          <rect x="142" y="56" width="100" height="44" rx="6" fill="var(--bg-secondary)" stroke="#60a5fa" />
          <text x="192" y="75" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Grupo (g)</text>
          <text x="192" y="91" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="11">r-x = 4+0+1 = 5</text>

          <rect x="254" y="56" width="100" height="44" rx="6" fill="var(--bg-secondary)" stroke="#60a5fa" />
          <text x="304" y="75" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Outros (o)</text>
          <text x="304" y="91" textAnchor="middle" fill="#f59e0b" fontWeight="700" fontSize="11">r-- = 4+0+0 = 4</text>

          <text x="192" y="124" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12">Exemplo: chmod 754 script.sh (-rwxr-xr--)</text>
          <text x="192" y="146" textAnchor="middle" fill="var(--text-muted)" fontSize="11">r (Read / Leitura) = 4  |  w (Write / Escrita) = 2  |  x (Execute) = 1</text>
          <text x="192" y="168" textAnchor="middle" fill="var(--text-muted)" fontSize="11">chown usuario:grupo arquivo  →  altera proprietário e grupo</text>
          <text x="192" y="190" textAnchor="middle" fill="var(--text-muted)" fontSize="11">1º caractere: (-) arquivo | (d) diretório | (l) link simbólico</text>

          {/* Right: FHS */}
          <rect x="390" y="18" width="355" height="194" rx="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="2" />
          <text x="567" y="42" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="13">Estrutura Padrão de Diretórios (FHS)</text>
          <text x="410" y="68" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">/etc</tspan> — Arquivos de configuração do sistema e serviços</text>
          <text x="410" y="90" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">/var</tspan> — Dados variáveis, logs (/var/log) e filas</text>
          <text x="410" y="112" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">/home</tspan> — Diretórios pessoais dos usuários comuns</text>
          <text x="410" y="134" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">/root</tspan> — Diretório pessoal do superusuário (root)</text>
          <text x="410" y="156" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">/bin e /sbin</tspan> — Binários essenciais e de administração</text>
          <text x="410" y="178" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">/dev e /proc</tspan> — Dispositivos e info de processos/kernel</text>
          <text x="410" y="200" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">/tmp</tspan> — Arquivos temporários (limpos no boot)</text>
        </svg>
      </div>
    );
  }

  if (type === 'nuvem_virtualizacao') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama: Responsabilidade Compartilhada (On-Premises vs. IaaS vs. PaaS vs. SaaS)</div>
        <svg viewBox="0 0 760 250" className="topic-svg" role="img" aria-label="Modelos de Computação em Nuvem">
          {/* Legend */}
          <rect x="200" y="10" width="16" height="12" rx="3" fill="rgba(59, 130, 246, 0.35)" stroke="#3b82f6" />
          <text x="222" y="20" fill="var(--text-primary)" fontSize="11" fontWeight="600">Você gerencia (Cliente)</text>
          <rect x="400" y="10" width="16" height="12" rx="3" fill="rgba(16, 185, 129, 0.35)" stroke="#10b981" />
          <text x="422" y="20" fill="var(--text-primary)" fontSize="11" fontWeight="600">Provedor gerencia (Nuvem)</text>

          {/* Headers */}
          <text x="115" y="48" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="12.5">On-Premises</text>
          <text x="290" y="48" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="12.5">IaaS (Ex: EC2, Azure VM)</text>
          <text x="470" y="48" textAnchor="middle" fill="#8b5cf6" fontWeight="700" fontSize="12.5">PaaS (Ex: App Service)</text>
          <text x="650" y="48" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="12.5">SaaS (Ex: M365, Gmail)</text>

          {/* Layers: 6 rows */}
          {/* Row 1: Aplicações & Dados */}
          <rect x="40" y="60" width="150" height="26" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" />
          <text x="115" y="77" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Aplicações e Dados</text>
          <rect x="215" y="60" width="150" height="26" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" />
          <text x="290" y="77" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Aplicações e Dados</text>
          <rect x="395" y="60" width="150" height="26" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" />
          <text x="470" y="77" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Aplicações e Dados</text>
          <rect x="575" y="60" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="650" y="77" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Aplicações e Dados*</text>

          {/* Row 2: Runtime / Middleware */}
          <rect x="40" y="90" width="150" height="26" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" />
          <text x="115" y="107" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Runtime / Middleware</text>
          <rect x="215" y="90" width="150" height="26" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" />
          <text x="290" y="107" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Runtime / Middleware</text>
          <rect x="395" y="90" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="470" y="107" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Runtime / Middleware</text>
          <rect x="575" y="90" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="650" y="107" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Runtime / Middleware</text>

          {/* Row 3: Sistema Operacional */}
          <rect x="40" y="120" width="150" height="26" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" />
          <text x="115" y="137" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Sistema Operacional</text>
          <rect x="215" y="120" width="150" height="26" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" />
          <text x="290" y="137" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Sistema Operacional</text>
          <rect x="395" y="120" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="470" y="137" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Sistema Operacional</text>
          <rect x="575" y="120" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="650" y="137" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Sistema Operacional</text>

          {/* Row 4: Virtualização */}
          <rect x="40" y="150" width="150" height="26" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" />
          <text x="115" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Virtualização (Hypervisor)</text>
          <rect x="215" y="150" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="290" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Virtualização (Hypervisor)</text>
          <rect x="395" y="150" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="470" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Virtualização (Hypervisor)</text>
          <rect x="575" y="150" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="650" y="167" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Virtualização (Hypervisor)</text>

          {/* Row 5: Servidores, Rede e Storage */}
          <rect x="40" y="180" width="150" height="26" rx="4" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" />
          <text x="115" y="197" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Servidores, Rede e Storage</text>
          <rect x="215" y="180" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="290" y="197" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Servidores, Rede e Storage</text>
          <rect x="395" y="180" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="470" y="197" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Servidores, Rede e Storage</text>
          <rect x="575" y="180" width="150" height="26" rx="4" fill="rgba(16, 185, 129, 0.25)" stroke="#10b981" />
          <text x="650" y="197" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Servidores, Rede e Storage</text>

          <text x="380" y="232" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">*No SaaS, o provedor entrega o software pronto; o cliente apenas configura usuários, permissões e insere seus dados.</text>
        </svg>
      </div>
    );
  }

  if (type === 'osi_tcpip') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama: Modelo OSI (7 Camadas) vs. Arquitetura TCP/IP (4 Camadas) & Protocolos</div>
        <svg viewBox="0 0 760 270" className="topic-svg" role="img" aria-label="OSI vs TCP/IP">
          <text x="165" y="22" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="13">Modelo OSI (7 Camadas)</text>
          <text x="530" y="22" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="13">TCP/IP (4 Camadas) & Principais Protocolos</text>

          {/* Camadas 7,6,5 -> Aplicacao */}
          <rect x="30" y="34" width="270" height="26" rx="5" fill="rgba(59, 130, 246, 0.14)" stroke="#3b82f6" />
          <text x="165" y="51" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">7. Aplicação</text>
          <rect x="30" y="64" width="270" height="26" rx="5" fill="rgba(59, 130, 246, 0.12)" stroke="#3b82f6" />
          <text x="165" y="81" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">6. Apresentação (Criptografia / Formato)</text>
          <rect x="30" y="94" width="270" height="26" rx="5" fill="rgba(59, 130, 246, 0.10)" stroke="#3b82f6" />
          <text x="165" y="111" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">5. Sessão (Controle de Diálogo)</text>

          <rect x="330" y="34" width="400" height="86" rx="8" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" strokeWidth="1.5" />
          <text x="530" y="60" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="12.5">4. Aplicação (TCP/IP)</text>
          <text x="530" y="80" textAnchor="middle" fill="var(--text-primary)" fontSize="11">HTTP(80) • HTTPS(443) • DNS(53) • DHCP(67/68)</text>
          <text x="530" y="98" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">SMTP(25/587) • IMAP(143/993) • LDAP(389) • SNMP(161/162) • SSH(22)</text>

          {/* Camada 4 -> Transporte */}
          <rect x="30" y="128" width="270" height="32" rx="5" fill="rgba(139, 92, 246, 0.14)" stroke="#8b5cf6" />
          <text x="165" y="148" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">4. Transporte (Segmentos / Datagramas)</text>
          <rect x="330" y="128" width="400" height="32" rx="6" fill="rgba(139, 92, 246, 0.14)" stroke="#8b5cf6" strokeWidth="1.5" />
          <text x="530" y="148" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">3. Transporte: TCP (Confiável / Conexão) • UDP (Rápido / Sem conexão)</text>

          {/* Camada 3 -> Internet */}
          <rect x="30" y="168" width="270" height="32" rx="5" fill="rgba(245, 158, 11, 0.14)" stroke="#f59e0b" />
          <text x="165" y="188" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">3. Rede (Pacotes / Roteamento • Roteador)</text>
          <rect x="330" y="168" width="400" height="32" rx="6" fill="rgba(245, 158, 11, 0.14)" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="530" y="188" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">2. Internet: IPv4 / IPv6 • ICMP (ping) • IPsec • NAT</text>

          {/* Camadas 2,1 -> Acesso a Rede */}
          <rect x="30" y="208" width="270" height="24" rx="5" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" />
          <text x="165" y="224" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">2. Enlace (Quadros / MAC • Switch L2 / VLAN)</text>
          <rect x="30" y="236" width="270" height="24" rx="5" fill="rgba(239, 68, 68, 0.10)" stroke="#ef4444" />
          <text x="165" y="252" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontWeight="600">1. Física (Bits / Cabos / Sinais • Hub / Repetidor)</text>
          <rect x="330" y="208" width="400" height="52" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" strokeWidth="1.5" />
          <text x="530" y="230" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">1. Acesso à Rede (Interface Física + Enlace)</text>
          <text x="530" y="248" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Ethernet (802.3 / CSMA/CD) • Wi-Fi (802.11) • ARP • PPP</text>
        </svg>
      </div>
    );
  }

  if (type === 'seguranca_cripto') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama: Criptografia Simétrica vs. Assimétrica e Assinatura Digital</div>
        <svg viewBox="0 0 760 220" className="topic-svg" role="img" aria-label="Criptografia e Assinatura Digital">
          <rect x="20" y="20" width="350" height="180" rx="10" fill="rgba(59, 130, 246, 0.08)" stroke="#3b82f6" strokeWidth="2" />
          <text x="195" y="46" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="13">Criptografia Simétrica vs. Assimétrica</text>
          <text x="38" y="74" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">Simétrica (Chave Única/Secreta):</tspan></text>
          <text x="38" y="92" fill="var(--text-muted)" fontSize="10.5">Mesma chave cifra e decifra • Muito rápida (AES, ChaCha20)</text>
          <text x="38" y="108" fill="var(--text-muted)" fontSize="10.5">Desafio: distribuição segura da chave compartilhada</text>
          <text x="38" y="138" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">Assimétrica (Par de Chaves: Pública + Privada):</tspan></text>
          <text x="38" y="156" fill="var(--text-muted)" fontSize="10.5">Confidencialidade: cifra com PÚBLICA do destinatário,</text>
          <text x="38" y="172" fill="var(--text-muted)" fontSize="10.5">decifra apenas com PRIVADA dele (RSA, ECC)</text>

          <rect x="390" y="20" width="350" height="180" rx="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="2" />
          <text x="565" y="46" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="13">Assinatura Digital (Hash + Chave Privada)</text>
          <text x="408" y="74" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">1. Resumo (Hash SHA-256):</tspan> garante INTEGRIDADE</text>
          <text x="408" y="92" fill="var(--text-muted)" fontSize="10.5">Função unidirecional de tamanho fixo (sem volta)</text>
          <text x="408" y="120" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">2. Cifragem do Hash com PRIVADA do remetente:</tspan></text>
          <text x="408" y="138" fill="var(--text-muted)" fontSize="10.5">Qualquer um valida com a PÚBLICA do remetente</text>
          <text x="408" y="164" fill="#10b981" fontWeight="700" fontSize="11">Garante: Autenticidade + Integridade + Não Repúdio</text>
          <text x="408" y="182" fill="var(--text-muted)" fontSize="10.5">(Obs.: Assinatura sozinha NÃO garante Confidencialidade!)</text>
        </svg>
      </div>
    );
  }

  if (type === 'banco_dados') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama: Normalização (1FN, 2FN, 3FN) e Subconjuntos SQL</div>
        <svg viewBox="0 0 760 220" className="topic-svg" role="img" aria-label="Normalização e SQL">
          <rect x="20" y="20" width="350" height="180" rx="10" fill="rgba(139, 92, 246, 0.08)" stroke="#8b5cf6" strokeWidth="2" />
          <text x="195" y="46" textAnchor="middle" fill="#8b5cf6" fontWeight="700" fontSize="13">Formas Normais (Modelo Relacional)</text>
          <text x="38" y="76" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">1FN (Primeira Forma Normal):</tspan></text>
          <text x="38" y="94" fill="var(--text-muted)" fontSize="10.5">Apenas valores ATÔMICOS (sem atributos multivalorados/listas)</text>
          <text x="38" y="120" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">2FN (Segunda Forma Normal):</tspan></text>
          <text x="38" y="138" fill="var(--text-muted)" fontSize="10.5">Estar na 1FN + eliminar dependências PARCIAIS da PK composta</text>
          <text x="38" y="164" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">3FN (Terceira Forma Normal):</tspan></text>
          <text x="38" y="182" fill="var(--text-muted)" fontSize="10.5">Estar na 2FN + eliminar dependências TRANSITIVAS entre não-chaves</text>

          <rect x="390" y="20" width="350" height="180" rx="10" fill="rgba(59, 130, 246, 0.08)" stroke="#3b82f6" strokeWidth="2" />
          <text x="565" y="46" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="13">Subconjuntos da Linguagem SQL</text>
          <text x="408" y="76" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">DDL (Definição):</tspan> CREATE, ALTER, DROP, TRUNCATE</text>
          <text x="408" y="104" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">DML (Manipulação):</tspan> INSERT, UPDATE, DELETE</text>
          <text x="408" y="132" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">DQL (Consulta):</tspan> SELECT (FROM, WHERE, GROUP BY, HAVING)</text>
          <text x="408" y="160" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">DCL (Controle):</tspan> GRANT, REVOKE</text>
          <text x="408" y="186" fill="var(--text-primary)" fontSize="11.5"><tspan fontWeight="700">TCL (Transação):</tspan> BEGIN, COMMIT, ROLLBACK, SAVEPOINT</text>
        </svg>
      </div>
    );
  }

  if (type === 'dev_ciclo_git') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama: Fluxo Git (Áreas de Trabalho) e Ágil (Scrum vs. Kanban)</div>
        <svg viewBox="0 0 760 210" className="topic-svg" role="img" aria-label="Fluxo Git e Metodologias Ágeis">
          <rect x="20" y="20" width="720" height="90" rx="10" fill="rgba(59, 130, 246, 0.08)" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="380" y="42" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="12.5">Fluxo de Estados no Controle de Versão Git</text>
          <rect x="40" y="56" width="145" height="40" rx="6" fill="var(--bg-secondary)" stroke="#60a5fa" />
          <text x="112" y="74" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="11">Working Directory</text>
          <text x="112" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Arquivos editados</text>
          <text x="205" y="74" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="10">git add</text>
          <line x1="185" y1="78" x2="225" y2="78" stroke="#10b981" strokeWidth="2" />
          <rect x="225" y="56" width="145" height="40" rx="6" fill="var(--bg-secondary)" stroke="#60a5fa" />
          <text x="297" y="74" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="11">Staging Area</text>
          <text x="297" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Index preparado</text>
          <text x="395" y="74" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="10">git commit</text>
          <line x1="370" y1="78" x2="420" y2="78" stroke="#10b981" strokeWidth="2" />
          <rect x="420" y="56" width="145" height="40" rx="6" fill="var(--bg-secondary)" stroke="#60a5fa" />
          <text x="492" y="74" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="11">Local Repository</text>
          <text x="492" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Histórico (.git)</text>
          <text x="588" y="74" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="10">git push</text>
          <line x1="565" y1="78" x2="610" y2="78" stroke="#3b82f6" strokeWidth="2" />
          <rect x="610" y="56" width="115" height="40" rx="6" fill="var(--bg-secondary)" stroke="#10b981" />
          <text x="667" y="74" textAnchor="middle" fill="var(--text-primary)" fontWeight="700" fontSize="11">Remote (GitHub)</text>
          <text x="667" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="10">git pull / fetch</text>

          <rect x="20" y="125" width="350" height="72" rx="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" />
          <text x="195" y="147" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="12">Scrum (Iterativo por Sprints fixos)</text>
          <text x="195" y="166" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Papéis: Product Owner, Scrum Master, Developers</text>
          <text x="195" y="182" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Eventos: Sprint, Planning, Daily, Review, Retrospective</text>

          <rect x="390" y="125" width="350" height="72" rx="10" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" />
          <text x="565" y="147" textAnchor="middle" fill="#f59e0b" fontWeight="700" fontSize="12">Kanban (Fluxo Contínuo)</text>
          <text x="565" y="166" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5">Sem Sprints obrigatórios • Visualização de fluxo em colunas</text>
          <text x="565" y="182" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Foco: Limite de WIP (Work in Progress) e Lead/Cycle Time</text>
        </svg>
      </div>
    );
  }

  if (type === 'etica_adm_principios') {
    return (
      <div className="diagram-card">
        <div className="diagram-title">Diagrama: Princípios Constitucionais (LIMPE) e Prazos da LAI</div>
        <svg viewBox="0 0 760 200" className="topic-svg" role="img" aria-label="Princípios da Administração Pública e LAI">
          <rect x="20" y="20" width="350" height="160" rx="10" fill="rgba(59, 130, 246, 0.08)" stroke="#3b82f6" strokeWidth="2" />
          <text x="195" y="45" textAnchor="middle" fill="#3b82f6" fontWeight="700" fontSize="13">Art. 37 da CF/88 — L.I.M.P.E.</text>
          <text x="38" y="72" fill="var(--text-primary)" fontSize="11"><tspan fontWeight="700">L - Legalidade:</tspan> só faz o que a lei autoriza/determina</text>
          <text x="38" y="94" fill="var(--text-primary)" fontSize="11"><tspan fontWeight="700">I - Impessoalidade:</tspan> finalidade pública, sem promoção pessoal</text>
          <text x="38" y="116" fill="var(--text-primary)" fontSize="11"><tspan fontWeight="700">M - Moralidade:</tspan> probidade, ética, boa-fé e lealdade</text>
          <text x="38" y="138" fill="var(--text-primary)" fontSize="11"><tspan fontWeight="700">P - Publicidade:</tspan> transparência como regra (sigilo é exceção)</text>
          <text x="38" y="160" fill="var(--text-primary)" fontSize="11"><tspan fontWeight="700">E - Eficiência:</tspan> inserida pela EC 19/1998 (produtividade)</text>

          <rect x="390" y="20" width="350" height="160" rx="10" fill="rgba(16, 185, 129, 0.08)" stroke="#10b981" strokeWidth="2" />
          <text x="565" y="45" textAnchor="middle" fill="#10b981" fontWeight="700" fontSize="13">Lei de Acesso à Informação (Lei 12.527/11)</text>
          <text x="408" y="72" fill="var(--text-primary)" fontSize="11"><tspan fontWeight="700">Resposta a Pedido:</tspan> imediato ou até 20 dias (+10 dias)</text>
          <text x="408" y="94" fill="var(--text-primary)" fontSize="11"><tspan fontWeight="700">Recurso contra negativa:</tspan> 10 dias</text>
          <text x="408" y="118" fill="var(--text-primary)" fontSize="11"><tspan fontWeight="700">Classificação de Sigilo (Prazos Máximos):</tspan></text>
          <text x="408" y="138" fill="var(--text-muted)" fontSize="11">• Ultrassecreta: 25 anos  |  Secreta: 15 anos  |  Reservada: 5 anos</text>
          <text x="408" y="160" fill="var(--text-muted)" fontSize="11">• Informação pessoal (intimidade): até 100 anos</text>
        </svg>
      </div>
    );
  }

  return null;
}
