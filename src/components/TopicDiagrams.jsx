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

  return null;
}
