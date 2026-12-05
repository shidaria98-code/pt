// Study cards adapted from the HGP 5.º teaching pack.
const HGP5_UNITS = [
  "A Península Ibérica — Localização e quadro natural",
  HGP_TOPIC,
  "A formação do Reino de Portugal",
  "Portugal nos séculos XIII e XIV",
  "A crise de 1383–1385",
  "A expansão portuguesa",
  "Da União Ibérica à Restauração da Independência"
];

const HGP5_STUDY = [
  ["HGP5.01.01","Representar a Terra","O globo representa a Terra em três dimensões. Um planisfério representa toda a superfície terrestre num plano, com deformações. Um mapa representa uma área vista de cima e reduzida segundo uma escala. O equador divide a Terra nos hemisférios norte e sul; o meridiano de Greenwich serve de referência à longitude.","globo terrestre","Modelo esférico da Terra.","глобус","Шарообразная модель Земли.","Qual representação tem forma esférica?","Globo terrestre"],
  ["HGP5.01.02","Orientação","A rosa dos ventos indica norte, sul, este e oeste e os rumos intermédios nordeste, sudeste, sudoeste e noroeste. A bússola ajuda a orientar o mapa; o GPS calcula a posição com sinais de satélites. Num mapa orientado a norte, o este fica à direita.","rosa dos ventos","Representação das direções de orientação.","роза ветров","Схема сторон света.","Que rumo fica entre norte e este?","Nordeste"],
  ["HGP5.01.03","Elementos do mapa","O título indica o tema, a legenda explica os símbolos, a orientação mostra as direções e a escala relaciona a distância no mapa com a distância real. Uma quadrícula permite localizar elementos por linha e coluna. A fonte indica a origem da informação. Numa escala 1:100 000, um centímetro corresponde a um quilómetro.","escala","Relação entre distância no mapa e distância real.","масштаб","Показывает, во сколько раз уменьшены реальные расстояния.","Na escala 1:100 000, 2 cm correspondem a quantos km?","2"],
  ["HGP5.01.04","Localização da Península Ibérica","A Península Ibérica situa-se no sudoeste da Europa, entre o oceano Atlântico e o mar Mediterrâneo. Os Pirenéus separam-na em grande parte do resto da Europa. Portugal continental ocupa a parte ocidental. Espanha ocupa a maior parte; Andorra e Gibraltar também se situam na península. Açores e Madeira são arquipélagos portugueses no Atlântico.","península","Território rodeado de água em grande parte e ligado a terra firme.","полуостров","Часть суши, окружённая водой с нескольких сторон.","Que oceano banha Portugal continental?","Atlântico"],
  ["HGP5.01.05","Relevo","O relevo corresponde às formas da superfície terrestre. As montanhas têm grandes altitudes e declives; os planaltos são áreas elevadas relativamente planas; as planícies apresentam menor desnível. A Meseta ocupa grande parte do interior ibérico. A serra da Estrela é uma importante elevação continental portuguesa; o Pico, nos Açores, é o ponto mais alto do país.","relevo","Conjunto das formas da superfície terrestre.","рельеф","Формы земной поверхности: горы, равнины и другие.","Que forma de relevo é elevada e relativamente plana?","Planalto"],
  ["HGP5.01.06","Litoral","O litoral é a zona de contacto entre terra e mar. Praias arenosas, arribas rochosas, cabos, baías e estuários resultam de processos naturais e ação humana. Sistemas lagunares, como a Ria de Aveiro, incluem águas parcialmente separadas do mar. O litoral favorece portos, pesca e turismo, mas está sujeito a erosão e inundação.","litoral","Zona de contacto entre terra e mar.","побережье","Территория рядом с морем.","Como se chama uma costa alta e rochosa?","Arriba"],
  ["HGP5.01.07","Hidrografia","Um rio nasce numa nascente, percorre um leito e termina numa foz. Afluentes alimentam o rio principal; a bacia hidrográfica reúne a área drenada pelo rio e seus afluentes. Douro, Tejo e Guadiana atravessam a fronteira entre Espanha e Portugal. O traçado do rio depende do relevo e da erosão.","bacia hidrográfica","Área drenada por um rio e pelos seus afluentes.","речной бассейн","Территория, с которой вода стекает в одну речную систему.","Que nome tem o local onde um rio termina?","Foz"],
  ["HGP5.01.08","Clima","O estado do tempo descreve as condições atmosféricas num momento; o clima descreve padrões observados durante muitos anos. A Península Ibérica está na zona temperada do hemisfério norte. A influência atlântica é forte no noroeste, enquanto muitas áreas mediterrânicas têm verões secos. Altitude e distância ao mar influenciam temperatura e precipitação.","clima","Padrão das condições atmosféricas ao longo de muitos anos.","климат","Обычные погодные условия местности за долгие годы.","Uma tarde chuvosa descreve clima ou estado do tempo?","Estado do tempo"],
  ["HGP5.01.09","Vegetação","A vegetação depende da água, temperatura, solo e ação humana. Carvalhos e outras espécies adaptadas à humidade são frequentes em áreas atlânticas; sobreiros e azinheiras adaptam-se à secura mediterrânica. Incêndios, plantações e espécies invasoras podem alterar a vegetação. Proteger habitats ajuda a conservar a biodiversidade.","vegetação","Conjunto das plantas de um lugar.","растительность","Растения, которые растут на определённой территории.","Que árvore fornece cortiça?","Sobreiro"],
  ["HGP5.01.10","Paisagem e ação humana","Uma paisagem reúne elementos naturais e humanos observáveis. Um esboço de paisagem seleciona e organiza os principais elementos. Estradas, barragens e campos agrícolas transformam o território; as alterações podem criar benefícios e problemas ambientais. Comparar imagens de épocas diferentes permite reconhecer mudanças e permanências.","paisagem","Aspeto observável de um território.","ландшафт","То, как выглядит местность.","Uma barragem é elemento natural ou humano?","Humano"],
  ["HGP5.02.01","Tempo e fontes históricas","A História estuda sociedades do passado através de fontes materiais, escritas, orais e visuais. Uma cronologia ordena acontecimentos. Na datação convencional cristã, a.C. indica antes de Cristo e d.C. depois de Cristo; não existe ano zero nessa contagem. O século I abrange os anos 1 a 100.","fonte histórica","Vestígio que fornece informação sobre o passado.","исторический источник","То, что помогает узнать о прошлом.","A que século pertence 1492?","XV"],
  ["HGP5.02.02","Comunidades recoletoras","Durante grande parte da Pré-História, grupos humanos obtinham alimentos através da caça, pesca e recoleção. Deslocavam-se conforme a disponibilidade de recursos. Utilizavam utensílios de pedra, madeira e osso. O fogo permitia aquecer, cozinhar e proteger-se. Nem todos os grupos seguiam o mesmo modo de vida.","recoleção","Recolha de alimentos disponíveis na natureza.","собирательство","Сбор дикорастущих растений и других природных продуктов.","Como se chama quem muda regularmente de lugar para viver?","Nómada"],
  ["HGP5.02.03","Comunidades agropastoris","A agricultura e a domesticação de animais permitiram produzir alimentos. Muitas comunidades passaram a viver em aldeias mais permanentes, tornando-se sedentárias. Surgiram novas tarefas, armazenamento, cerâmica e tecidos. A mudança ocorreu gradualmente e não eliminou a caça e a recoleção.","sedentário","Pessoa ou comunidade que vive de forma relativamente permanente num lugar.","оседлый","Тот, кто постоянно живёт в одном месте.","Que atividade permite cultivar alimentos?","Agricultura"],
  ["HGP5.02.04","Megalitismo","As comunidades pré-históricas construíram monumentos com grandes pedras. As antas serviam frequentemente de sepultura coletiva; menires são pedras erguidas verticalmente. Os vestígios arqueológicos ajudam a compreender práticas funerárias e organização social, mas nem sempre revelam com certeza as crenças dos construtores.","anta","Monumento megalítico frequentemente funerário.","дольмен","Сооружение из больших камней, часто использовавшееся для погребения.","Qual monumento é uma pedra erguida?","Menir"],
  ["HGP5.02.05","Iberos, Celtas e Celtiberos","Antes da conquista romana, a Península Ibérica era habitada por comunidades diversas. Os Iberos ocupavam sobretudo áreas orientais e meridionais; povos de cultura celta viviam em várias regiões interiores e ocidentais. Os Celtiberos desenvolveram culturas próprias no interior. Castros eram povoados fortificados, não exclusivos de um único povo.","castro","Povoado fortificado, muitas vezes num local elevado.","укреплённое поселение","Поселение, защищённое стенами или укреплениями.","Que nome se dá a um povoado fortificado?","Castro"],
  ["HGP5.02.06","Fenícios, Gregos e Cartagineses","Povos mediterrânicos estabeleceram contactos comerciais com comunidades ibéricas. Fenícios fundaram entrepostos e difundiram técnicas e escrita; gregos comerciaram sobretudo no litoral oriental; cartagineses ampliaram a sua influência no sul e sudeste. Os contactos envolveram trocas, adaptação cultural e também conflitos.","entreposto","Local de armazenamento e troca de mercadorias.","торговый пункт","Место, где хранят и обменивают товары.","Que atividade aproximou estes povos das comunidades ibéricas?","Comércio"],
  ["HGP5.02.07","Recursos e contactos","Metais, sal, produtos agrícolas e pescado atraíram comerciantes. A localização costeira facilitava as viagens marítimas. As trocas permitiram circular objetos e conhecimentos; não significavam que todos os povos vivessem em igualdade ou sem conflitos.","recurso natural","Elemento da natureza utilizado pelas pessoas.","природный ресурс","То, что люди получают из природы и используют.","O cobre é recurso natural ou produto exclusivamente industrial?","Recurso natural"],
  ["HGP5.02.08","Conquista romana","Roma expandiu o seu domínio no Mediterrâneo. A intervenção romana na Península Ibérica começou em 218 a.C., durante a Segunda Guerra Púnica. A conquista prolongou-se por cerca de dois séculos e encontrou resistências. A península passou a integrar províncias do mundo romano.","império","Estado que domina vários territórios e populações.","империя","Государство, управляющее разными территориями и народами.","Em que ano começou a intervenção romana na península?","218 a.C."],
  ["HGP5.02.09","Resistência dos Lusitanos","Os Lusitanos resistiram à expansão romana no ocidente peninsular. Viriato liderou parte dessa resistência no século II a.C. A sua morte não significou o fim imediato de todas as resistências. A conquista resultou de campanhas, acordos e integração gradual.","resistência","Ação de oposição a um domínio ou imposição.","сопротивление","Действия против чужой власти или принуждения.","Quem liderou a resistência lusitana?","Viriato"],
  ["HGP5.02.10","Romanização","A romanização foi a transformação gradual das sociedades conquistadas pelo contacto com instituições, língua, costumes e técnicas romanas. Estradas, cidades, leis, moeda e latim facilitaram a integração. As populações locais mantiveram também práticas próprias; o processo não foi igual em todos os lugares.","romanização","Processo de difusão e adaptação de elementos culturais romanos.","романизация","Постепенное распространение римского языка, законов и образа жизни.","De que língua deriva principalmente o português?","Latim"],
  ["HGP5.02.11","Herança romana e cristianismo","Pontes, estradas, mosaicos, ruínas urbanas e a língua portuguesa testemunham a herança romana. O cristianismo surgiu no século I e difundiu-se no Império Romano; passou de religião perseguida a religião favorecida e, mais tarde, oficial. A era cristã tornou-se referência de datação em muitos países.","cristianismo","Religião baseada nos ensinamentos de Jesus Cristo.","христианство","Религия, основанная на учении Иисуса Христа.","Que religião surgiu no século I?","Cristianismo"],
  ["HGP5.02.12","Povos germânicos","No século V, Suevos, Vândalos e Alanos entraram na Península Ibérica; os Visigodos consolidaram depois um reino peninsular. Os Suevos estabeleceram um reino no noroeste. A mudança política não apagou imediatamente a língua latina, o cristianismo ou as estruturas romanas.","reino","Território governado por um rei ou rainha.","королевство","Государство во главе с королём или королевой.","Que povo estabeleceu um reino no noroeste?","Suevos"],
  ["HGP5.02.13","Islão e conquista muçulmana","O Islão surgiu na Arábia no século VII. Em 711, forças muçulmanas atravessaram o estreito de Gibraltar e conquistaram grande parte da península. Al-Andalus conheceu diferentes formas de governo. Muçulmano designa quem segue o Islão; árabe não é sinónimo de muçulmano; mouro é uma designação histórica variável.","muçulmano","Pessoa que segue o Islão.","мусульманин","Человек, исповедующий ислам.","Em que ano começou a conquista muçulmana?","711"],
  ["HGP5.02.14","Sociedade de Al-Andalus","Em Al-Andalus viveram populações muçulmanas, cristãs e judaicas. Existiram contactos comerciais e culturais, mas também desigualdades legais, conflitos e mudanças de poder. A convivência variou conforme a época e o território. Cidades como Córdova tornaram-se centros de cultura e comércio.","convivência","Vida em contacto entre pessoas ou grupos diferentes.","сосуществование","Совместная жизнь разных групп людей.","Qual cidade foi importante centro de Al-Andalus?","Córdova"],
  ["HGP5.02.15","Herança muçulmana","A presença muçulmana deixou marcas na arquitetura, agricultura, técnicas de regadio e vocabulário. Palavras como azeite e alface têm origem árabe. Muitas técnicas circularam entre diferentes culturas. Vestígios materiais e linguísticos permitem investigar essa herança.","herança cultural","Elementos culturais transmitidos entre gerações.","культурное наследие","То, что люди перенимают от прошлых поколений.","Qual palavra tem origem árabe: azeite ou ponte?","Azeite"],
  ["HGP5.02.16","Expansão cristã","A partir de territórios cristãos do norte, diferentes reinos expandiram-se para sul durante séculos. O processo incluiu conquistas, alianças, tréguas e conflitos, também entre reinos cristãos. É frequentemente chamado Reconquista, termo que não deve ocultar a diversidade de sociedades peninsulares.","expansão","Aumento da área de influência ou domínio.","расширение","Увеличение территории или влияния.","Em que direção geral avançaram os reinos cristãos?","Sul"],
  ["HGP5.03.01","Condado Portucalense","O Condado Portucalense integrava o reino de Leão. D. Henrique recebeu o governo do condado e D. Teresa exerceu o poder após a sua morte. D. Afonso Henriques disputou o controlo político e venceu em São Mamede em 1128. A autonomia desenvolveu-se no contexto da expansão cristã.","condado","Território governado por um conde ou condessa.","графство","Территория под управлением графа или графини.","Em que ano ocorreu São Mamede?","1128"],
  ["HGP5.03.02","D. Afonso Henriques","D. Afonso Henriques procurou afirmar a autonomia do território e expandi-lo para sul. A vitória de Ourique em 1139 ficou associada à afirmação régia. Em 1147, conquistou Santarém e Lisboa com apoio de cruzados nesta última conquista. A independência foi um processo político e militar.","independência","Capacidade de um Estado se governar sem submissão a outro.","независимость","Возможность государства управлять собой.","Quem foi o primeiro rei de Portugal?","D. Afonso Henriques"],
  ["HGP5.03.03","Reconhecimento do reino","O acordo de Zamora, em 1143, marcou o reconhecimento da posição régia de D. Afonso Henriques por Afonso VII. Em 1179, a bula Manifestis Probatum do papa Alexandre III reconheceu o reino português. Estes acontecimentos mostram que a independência se consolidou em etapas.","tratado","Acordo formal entre poderes políticos.","договор","Официальное соглашение между государствами или правителями.","Em que ano ocorreu o reconhecimento papal?","1179"],
  ["HGP5.03.04","Expansão do território","Os reis portugueses expandiram o território para sul, conquistando e organizando novas terras. Em 1249, no reinado de D. Afonso III, a conquista do Algarve completou a expansão portuguesa no continente em direção ao sul. A ocupação envolveu povoamento, defesa e administração.","território","Espaço sob determinado domínio ou organização.","территория","Пространство, которым управляет государство или другая власть.","Em que ano se concluiu a conquista do Algarve?","1249"],
  ["HGP5.03.05","Fronteiras de Portugal","O Tratado de Alcanizes, assinado em 1297 por D. Dinis e Fernando IV de Castela, fixou grande parte da fronteira terrestre portuguesa. Uma fronteira separa territórios políticos. A fronteira atual não é rigorosamente idêntica à medieval; mapas de épocas diferentes ajudam a observar alterações.","fronteira","Limite entre territórios políticos.","граница","Линия, разделяющая территории.","Que tratado fixou grande parte da fronteira em 1297?","Alcanizes"],
  ["HGP5.04.01","Grupos sociais","A sociedade medieval portuguesa era hierarquizada. Clero, nobreza e povo tinham funções, direitos e obrigações diferentes. O clero dedicava-se à religião e educação; a nobreza à guerra e administração; grande parte do povo trabalhava na agricultura e ofícios. Existiam diferenças internas em cada grupo.","grupo social","Conjunto de pessoas com características ou posição social semelhantes.","социальная группа","Люди с похожим положением в обществе.","Que grupo tinha como função principal a vida religiosa?","Clero"],
  ["HGP5.04.02","Nobreza","A nobreza detinha terras, rendimentos e privilégios e prestava serviços militares ao rei. Os ricos-homens eram membros da alta nobreza. Cavaleiros-vilãos podiam ter recursos para servir a cavalo sem pertencer à alta nobreza. Castelos e senhorios eram centros de poder.","nobreza","Grupo privilegiado ligado à posse de terras e funções militares.","дворянство","Привилегированная группа, связанная с землёй и военной службой.","Como se designavam membros da alta nobreza?","Ricos-homens"],
  ["HGP5.04.03","Clero","O clero incluía membros que serviam comunidades e membros de ordens religiosas. Mosteiros administravam terras, acolhiam viajantes e preservavam conhecimentos. A Igreja exercia influência religiosa, económica e política. Nem todos os membros do clero tinham a mesma riqueza.","clero","Grupo de pessoas com funções religiosas na Igreja.","духовенство","Люди, выполняющие религиозные обязанности в церкви.","Que instituição religiosa podia copiar manuscritos?","Mosteiro"],
  ["HGP5.04.04","Povo","Camponeses, artesãos e comerciantes integravam o povo. Muitos camponeses trabalhavam terras de senhores e entregavam rendas ou serviços. Foreiros pagavam foro pelo uso da terra; herdadores possuíam direitos sobre propriedades herdadas. As condições de vida variavam entre campo e cidade.","foro","Prestação devida pelo uso de uma propriedade.","земельный оброк","Плата за пользование чужой землёй.","Quem pagava foro?","Foreiro"],
  ["HGP5.04.05","Agricultura","A agricultura sustentava grande parte da população. Cereais, vinha e oliveira eram importantes; a criação de animais fornecia alimentos e matérias-primas. Técnicas, clima e disponibilidade de terra condicionavam as colheitas. Uma má colheita podia provocar fome e subida dos preços.","agricultura","Cultivo da terra para obter produtos.","земледелие","Выращивание растений для получения продуктов.","Que atividade produz cereais?","Agricultura"],
  ["HGP5.04.06","Artesanato","Os artesãos transformavam matérias-primas em objetos úteis. Ferreiros trabalhavam metal, oleiros produziam cerâmica e tecelões faziam tecidos. Os ofícios concentravam-se também nas vilas e cidades, onde havia compradores e mercados.","artesão","Pessoa que fabrica objetos através de um ofício manual.","ремесленник","Человек, который изготавливает вещи своим ремеслом.","Quem fabrica objetos de barro?","Oleiro"],
  ["HGP5.04.07","Comércio e feiras","Mercados locais abasteciam populações; feiras periódicas reuniam comerciantes de várias regiões. A moeda facilitava as trocas, embora existisse troca direta. Portos e caminhos ligavam produtores e consumidores. Cartas de feira podiam estabelecer regras e proteção para os comerciantes.","feira","Mercado realizado periodicamente num lugar.","ярмарка","Рынок, который проводится в определённые дни.","Que instituição reunia comerciantes periodicamente?","Feira"],
  ["HGP5.04.08","Concelhos e forais","Os concelhos eram comunidades com organização local. Cartas de foral definiam direitos, deveres, impostos e regras de administração. O pelourinho podia simbolizar a autoridade municipal. Comparar um foral com regras municipais atuais permite reconhecer mudanças na participação política.","foral","Documento que estabelecia regras e direitos de um concelho.","грамота о правах общины","Документ, определявший права и обязанности жителей общины.","Que documento regulava direitos do concelho?","Foral"],
  ["HGP5.04.09","Comunidades judaicas e muçulmanas","Judeus e muçulmanos participaram na economia e cultura medievais portuguesas. Desenvolveram atividades comerciais, artesanais e intelectuais. As comunidades tinham instituições próprias, mas enfrentavam restrições e desigualdades. A convivência não excluía discriminação e conflitos.","comunidade","Grupo de pessoas ligado por relações e práticas comuns.","община","Группа людей, связанных общими традициями или жизнью.","A convivência medieval significava igualdade plena?","Não"],
  ["HGP5.04.10","D. Dinis","D. Dinis governou entre 1279 e 1325. Promoveu a administração, agricultura, comércio e cultura. Em 1290 foi criado o Estudo Geral, origem da universidade portuguesa. A afirmação do português na administração e o Tratado de Alcanizes ilustram a consolidação do reino.","Estudo Geral","Instituição medieval de ensino superior.","университетская школа","Средневековое высшее учебное заведение.","Em que ano foi criado o Estudo Geral?","1290"],
  ["HGP5.05.01","Crise do século XIV","A Europa sofreu crises agrícolas, guerras e epidemias. A Peste Negra atingiu Portugal em 1348, causando elevada mortalidade. A escassez de trabalhadores e as dificuldades económicas alteraram relações sociais. A crise política portuguesa de 1383 teve também causas dinásticas próprias.","crise","Período de dificuldades e mudanças profundas.","кризис","Период серьёзных трудностей и перемен.","Que epidemia atingiu Portugal em 1348?","Peste Negra"],
  ["HGP5.05.02","Sucessão de D. Fernando","D. Fernando morreu em 1383 sem filho varão sobrevivente. A sua filha D. Beatriz era casada com o rei de Castela. A possibilidade de união das coroas gerou oposição e receios sobre a autonomia portuguesa. D. Leonor Teles assumiu inicialmente a regência.","sucessão","Transmissão do poder régio após a morte ou saída do monarca.","наследование престола","Переход королевской власти к следующему правителю.","Em que ano morreu D. Fernando?","1383"],
  ["HGP5.05.03","Mestre de Avis","D. João, Mestre de Avis, tornou-se figura central da oposição à regência e à influência castelhana. Recebeu apoio de setores urbanos e de parte da nobreza; outros grupos apoiaram D. Beatriz. As escolhas políticas refletiam interesses diversos, não apenas a origem social.","regência","Governo exercido em nome de um monarca ou durante uma transição.","регентство","Временное управление вместо монарха.","Quem se tornou líder da oposição?","Mestre de Avis"],
  ["HGP5.05.04","Cortes de Coimbra","Em 1385, as Cortes de Coimbra escolheram D. João como rei. João das Regras apresentou argumentos jurídicos sobre a sucessão. A decisão afirmou uma nova dinastia, mas a guerra com Castela ainda não tinha terminado.","Cortes","Assembleia medieval de representantes de grupos do reino.","кортесы","Средневековое собрание представителей сословий.","Em que cidade se realizaram as Cortes de 1385?","Coimbra"],
  ["HGP5.05.05","Aljubarrota","A vitória portuguesa em Aljubarrota, em 14 de agosto de 1385, foi decisiva para a consolidação de D. João I e da independência. Nuno Álvares Pereira teve papel importante. A vitória não eliminou imediatamente todos os conflitos diplomáticos e militares.","dinastia","Sequência de governantes da mesma família ou casa régia.","династия","Ряд правителей одного рода.","Em que ano ocorreu Aljubarrota?","1385"],
  ["HGP5.05.06","Consequências da crise","A dinastia de Avis consolidou-se e a independência portuguesa foi preservada. A nova configuração política favoreceu determinados grupos e alianças. O Tratado de Windsor de 1386 reforçou a ligação com Inglaterra. A crise mostra como sucessão, interesses sociais e guerra se relacionam.","aliança","Acordo de cooperação entre poderes ou grupos.","союз","Соглашение о совместных действиях.","Que dinastia iniciou D. João I?","Avis"],
  ["HGP5.06.01","Motivações da expansão","A expansão marítima portuguesa relacionou-se com comércio, procura de recursos, interesses políticos, religião e posição atlântica. Diferentes grupos tinham objetivos distintos. A conquista de Ceuta em 1415 é um marco inicial; a expansão incluiu exploração, ocupação e violência.","expansão marítima","Alargamento de contactos e domínio através de viagens marítimas.","морская экспансия","Расширение связей и власти через морские путешествия.","Que cidade foi conquistada em 1415?","Ceuta"],
  ["HGP5.06.02","Navegação e instrumentos","A navegação oceânica exigia conhecimento dos ventos e correntes, observação astronómica e experiência. Bússola, astrolábio e quadrante ajudavam a orientar e estimar latitude. Cartas náuticas representavam costas e rotas. A caravela favoreceu certas manobras, enquanto naus transportavam grandes cargas.","instrumento náutico","Instrumento usado para orientar ou determinar a posição de um navio.","навигационный прибор","Прибор для определения направления или положения судна.","Que instrumento indica direções magnéticas?","Bússola"],
  ["HGP5.06.03","Madeira e Açores","Os arquipélagos atlânticos foram ocupados e povoados pelos portugueses no século XV. Na Madeira, a produção de açúcar ganhou importância; nos Açores, agricultura e criação de animais abasteciam populações e navios. As capitanias organizavam a administração e povoamento.","capitania","Divisão territorial administrada por um capitão com poderes concedidos pela Coroa.","капитания","Территория, которой управлял назначенный капитан.","Que arquipélago se destacou na produção açucareira?","Madeira"],
  ["HGP5.06.04","Costa africana","As viagens portuguesas avançaram ao longo da costa africana. Gil Eanes ultrapassou o cabo Bojador em 1434. Foram estabelecidos contactos, feitorias e relações comerciais com sociedades africanas, incluindo trocas e violência. A navegação aproveitou conhecimentos acumulados de vários povos.","feitoria","Estabelecimento comercial num território distante.","фактория","Торговое представительство в далёкой стране.","Quem ultrapassou o Bojador em 1434?","Gil Eanes"],
  ["HGP5.06.05","Bartolomeu Dias","Em 1488, Bartolomeu Dias contornou o extremo sul de África, demonstrando a possibilidade de ligação marítima entre Atlântico e Índico. O cabo passou a chamar-se cabo da Boa Esperança. A viagem abriu caminho para novas expedições, sem garantir controlo automático das rotas.","rota","Percurso seguido numa deslocação.","маршрут","Путь, по которому движется судно или человек.","Que cabo foi contornado em 1488?","Cabo da Boa Esperança"],
  ["HGP5.06.06","Vasco da Gama","Vasco da Gama chegou a Calecute, na Índia, em 1498, por via marítima em torno de África. Encontrou redes comerciais asiáticas já estabelecidas. A ligação permitiu comércio de especiarias e intensificou disputas pelo controlo de rotas e portos.","especiaria","Produto vegetal usado para aromatizar ou temperar alimentos.","пряность","Растительный продукт, придающий пище вкус и аромат.","Em que ano chegou Vasco da Gama à Índia?","1498"],
  ["HGP5.06.07","Tratado de Tordesilhas","Portugal e Castela assinaram o Tratado de Tordesilhas em 1494, estabelecendo uma linha de divisão das áreas de expansão pretendidas pelas coroas. O acordo não respeitou a soberania dos povos que habitavam esses territórios e não representou uma divisão aceite por todos os países.","tratado","Acordo formal entre poderes políticos.","договор","Официальное соглашение между правителями или государствами.","Em que ano foi assinado Tordesilhas?","1494"],
  ["HGP5.06.08","Pedro Álvares Cabral","A armada de Pedro Álvares Cabral chegou à costa do atual Brasil em 1500. O território já era habitado por numerosos povos indígenas. O contacto iniciou relações que incluíram trocas, ocupação e violência. A colonização intensificou-se posteriormente.","colonização","Ocupação e organização de um território por um poder externo.","колонизация","Захват и управление территорией внешней властью.","Em que ano chegou Cabral ao Brasil?","1500"],
  ["HGP5.06.09","Império no Oriente","Portugal estabeleceu uma rede de fortalezas, feitorias e portos no Índico. Goa foi conquistada em 1510 e Malaca em 1511. O controlo de pontos estratégicos não equivalia ao domínio de toda a Ásia. As relações incluíram comércio, diplomacia e conflitos.","fortaleza","Construção defensiva destinada a proteger um lugar.","крепость","Укреплённое сооружение для защиты места.","Que cidade foi conquistada em 1510?","Goa"],
  ["HGP5.06.10","Colonização do Brasil","A Coroa organizou capitanias hereditárias no século XVI e criou o governo-geral em 1549. A produção de açúcar expandiu-se com grandes propriedades e trabalho escravizado. Povos indígenas resistiram à ocupação e sofreram deslocações, doenças e violência.","capitania hereditária","Território colonial concedido para administração transmissível por herança.","наследственная капитания","Колониальная территория, управление которой могло передаваться по наследству.","Em que ano foi criado o governo-geral?","1549"],
  ["HGP5.06.11","Tráfico e escravização","A expansão portuguesa esteve ligada ao tráfico de seres humanos. Pessoas africanas foram capturadas ou compradas e transportadas à força para trabalhar em condições violentas. A escravização negava liberdade e direitos. As pessoas escravizadas conservaram conhecimentos, criaram comunidades e resistiram de várias formas.","pessoa escravizada","Pessoa privada de liberdade e submetida ao domínio de outra.","порабощённый человек","Человек, которого лишили свободы и заставили подчиняться другому.","O tráfico de pessoas respeitava a liberdade humana?","Não"],
  ["HGP5.06.12","Comércio mundial","Produtos, pessoas e conhecimentos circularam entre Europa, África, Ásia e América. Lisboa tornou-se um importante centro comercial. As trocas alteraram hábitos alimentares e economias, mas os lucros e custos foram distribuídos de forma desigual. Redes globais coexistiam com mercados locais.","comércio","Compra, venda ou troca de bens e serviços.","торговля","Покупка, продажа или обмен товарами и услугами.","Que cidade portuguesa era centro das rotas comerciais?","Lisboa"],
  ["HGP5.06.13","Migrações e diversidade","A expansão provocou migrações voluntárias e forçadas. Portugueses instalaram-se em outros continentes; pessoas escravizadas foram deslocadas contra a sua vontade. Comunidades judaicas, muçulmanas e ciganas tiveram trajetórias distintas na península. A diversidade cultural exige respeito pela dignidade e pela diferença.","migração","Deslocação de pessoas com mudança de residência.","миграция","Переезд людей на другое место жительства.","Uma deslocação forçada é sempre voluntária?","Não"],
  ["HGP5.06.14","Missionação","A missionação procurava difundir a religião cristã. Missionários criaram escolas e comunidades, aprenderam línguas e produziram textos, mas a conversão também se relacionou com imposição cultural e domínio colonial. É necessário distinguir troca cultural de coerção.","missionação","Atividade destinada a difundir uma religião.","миссионерство","Деятельность по распространению религии.","Que religião procuravam difundir os missionários portugueses?","Cristianismo"],
  ["HGP5.06.15","Arte manuelina","O manuelino desenvolveu-se sobretudo no reinado de D. Manuel I. Elementos decorativos como cordas, esferas armilares e motivos vegetais aparecem em edifícios religiosos e civis. O Mosteiro dos Jerónimos e a Torre de Belém são exemplos importantes. O património revela também o contexto económico e político da expansão.","manuelino","Estilo artístico português associado ao final do gótico e à época de D. Manuel I.","мануэлино","Португальский художественный стиль эпохи Мануэла I.","Que mosteiro de Lisboa exemplifica o manuelino?","Mosteiro dos Jerónimos"],
  ["HGP5.06.16","O mundo em transformação","A expansão criou ligações duradouras entre continentes, modificando alimentação, línguas, economias e sociedades. Os efeitos incluíram intercâmbio cultural, colonização, escravização e resistência. Comparar mapas, objetos e testemunhos permite reconhecer perspetivas diferentes e avaliar consequências sem reduzir a história a uma única narrativa.","intercâmbio cultural","Circulação de práticas, ideias e conhecimentos entre grupos.","культурный обмен","Обмен знаниями, идеями и обычаями между народами.","A expansão teve apenas consequências positivas?","Não"],
  ["HGP5.07.01","D. Sebastião e Alcácer Quibir","D. Sebastião morreu na batalha de Alcácer Quibir, em 1578, sem descendência. O cardeal D. Henrique sucedeu-lhe e morreu em 1580, deixando uma crise sucessória. Diferentes candidatos disputaram o trono português.","crise sucessória","Disputa sobre quem deve suceder ao governante.","кризис престолонаследия","Спор о том, кто должен стать следующим правителем.","Em que ano morreu D. Sebastião?","1578"],
  ["HGP5.07.02","União Ibérica","Filipe II de Espanha afirmou-se como rei de Portugal, Filipe I, em 1580. As Cortes de Tomar de 1581 reconheceram-no e estabeleceram compromissos de manutenção de instituições portuguesas. As coroas ficaram sob o mesmo monarca, sem fusão completa dos reinos.","união dinástica","Situação em que dois reinos têm o mesmo monarca.","династическая уния","Два государства имеют одного правителя.","Que rei espanhol se tornou Filipe I de Portugal?","Filipe II"],
  ["HGP5.07.03","Descontentamento","Durante o domínio filipino, guerras e rivalidades internacionais afetaram os interesses portugueses. Ataques a territórios ultramarinos, impostos e conflitos sobre cargos e autonomia aumentaram o descontentamento. Nem todos os grupos tinham os mesmos interesses.","domínio filipino","Período em que Portugal foi governado pelos monarcas da dinastia filipina.","правление Филиппов","Период правления общих для Испании и Португалии монархов.","O descontentamento teve apenas uma causa?","Não"],
  ["HGP5.07.04","Restauração","Em 1 de dezembro de 1640, um grupo de conspiradores derrubou o governo filipino em Lisboa e proclamou D. João IV. Começou a dinastia de Bragança. A restauração da independência exigiu ainda defesa militar e reconhecimento internacional.","Restauração","Processo de recuperação da independência portuguesa iniciado em 1640.","восстановление независимости","Возвращение независимости Португалии, начавшееся в 1640 году.","Quem foi proclamado rei em 1640?","D. João IV"],
  ["HGP5.07.05","Consolidação da independência","A Guerra da Restauração prolongou-se até 1668, quando Espanha reconheceu a independência portuguesa. Comparar 1383–1385 e 1578–1640 mostra semelhanças nas crises dinásticas e diferenças na duração e contexto internacional. A independência dependeu de decisões políticas, alianças e conflitos.","reconhecimento","Aceitação formal de uma situação política por outro poder.","признание","Официальное признание политического положения другой властью.","Em que ano Espanha reconheceu a independência?","1668"]
];

const HGP5_CATALOG = HGP5_STUDY.map(([id, title, body, term, definition, translation, support, prompt, answer]) => {
  const unit = id.split(".")[1];
  const topic = HGP5_UNITS[Number(unit) - 1];
  const published = HGP_LESSONS.find(entry => entry.id === id);
  if (published) return { ...published, topic };

  const termId = Object.keys(HGP_WORDS).find(key =>
    HGP_WORDS[key].pt.toLocaleLowerCase("pt-PT") === term.toLocaleLowerCase("pt-PT")
    && HGP_WORDS[key].explanation_pt === definition
  ) ?? id.toLowerCase() + ".conceito";
  HGP_WORDS[termId] ??= { pt: term, explanation_pt: definition, ru: translation, explanation_ru: support };

  function part(id, prompt, answers, explanation, explanationRu) {
    return { id, prompt, answers, explanation, explanation_ru: explanationRu };
  }

  const candidates = HGP5_STUDY.filter(row => row[0] !== id && row[0].split(".")[1] === unit
    && row[3].toLocaleLowerCase("pt-PT") !== term.toLocaleLowerCase("pt-PT"));
  const distractors = [...new Set(candidates.map(row => row[3]))].slice(0, 2);
  const options = [...distractors];
  options.splice(Number(id.split(".")[2]) % (options.length + 1), 0, term);
  const activity = (suffix, prompt, question) => ({ id: id + "." + suffix, prompt, parts: [question] });
  return {
    id, year: "5", subject: "hgp", slug: id.toLowerCase().replaceAll(".", "-"), title, topic,
    material: {
      id, title, theory: [{ title: "Compreender", blocks: [body] }], terms: [termId],
      activities: [
        activity("E01", "Identifica o conceito.", {
          ...part("conceito", definition, [term], definition, support), options, term: termId
        }),
        activity("V01", "Verifica o que aprendeste.", part("resposta", prompt, [answer], body))
      ]
    }
  };
});

const HGP5_SEQUENCES = [
  [
    [1, 4, "Do globo ao mapa: localizar a Península Ibérica"],
    [5, 10, "Relevo, rios, clima e paisagens da Península Ibérica"]
  ],
  [
    [1, 4, "Das comunidades recoletoras às primeiras aldeias"],
    [5, 7, "Povos peninsulares e contactos no Mediterrâneo"],
    [8, 12, "A conquista romana e as mudanças na Península"],
    [13, 16, "Al-Andalus, legados e expansão cristã"]
  ],
  [[1, 5, "Do Condado Portucalense à definição das fronteiras"]],
  [
    [1, 4, "Como se organizava a sociedade medieval"],
    [5, 10, "Trabalho, comércio e vida nos concelhos"]
  ],
  [[1, 6, "Da crise de sucessão à consolidação da dinastia de Avis"]],
  [
    [1, 6, "Motivos, técnicas e rotas da expansão marítima"],
    [7, 10, "Tratados, viagens e formação do império"],
    [11, 16, "Escravização, comércio e contactos culturais"]
  ],
  [[1, 5, "Da crise de 1580 ao reconhecimento da independência"]]
];

const HGP5_EXPLORATIONS = {
  "02-01": {
    supportRu: "По отдельной находке трудно понять, как жили люди. Серп помогает предположить, что здесь собирали урожай. Если рядом нашли обугленные зёрна и остатки домов, у археолога появляется несколько независимых подсказок.",
    comparison: {
      caption: "O que podemos inferir dos vestígios?",
      headers: ["Vestígio", "Hipótese", "Outra pista a procurar"],
      rows: [
        ["Ponta de pedra", "Pode ter sido usada para caçar.", "Marcas de uso e ossos de animais."],
        ["Grãos carbonizados", "As pessoas podiam cultivar e guardar cereais.", "Recipientes, foices e estruturas de armazenamento."],
        ["Restos de casas", "O lugar pode ter sido ocupado durante períodos longos.", "Várias construções, lareiras e objetos do dia a dia."]
      ]
    },
    extra: [{ title: "O que muda quando se começa a produzir alimentos?", blocks: [
      "Cultivar significa voltar ao mesmo terreno para semear, cuidar das plantas e colher. Guardar parte da colheita exige recipientes ou outros espaços de armazenamento. Juntas, estas atividades ajudam a explicar por que muitas comunidades se fixaram em aldeias.",
      "A mudança foi gradual e aconteceu em momentos diferentes. Uma comunidade que cultivava cereais podia continuar a caçar e a recolher frutos. Para investigar o que mudou num lugar concreto, compara vestígios de épocas diferentes e procura várias pistas que sustentem a mesma interpretação."
    ] }],
    apply: ["Que conjunto de vestígios apoia melhor a hipótese de agricultura numa aldeia?", ["Uma ponta de pedra isolada", "Grãos, foices e locais de armazenamento", "Ossos de um animal selvagem"], "Grãos, foices e locais de armazenamento", "As pistas em conjunto apontam para a colheita, o uso de cereais e a sua conservação."]
  },
  "02-05": {
    supportRu: "Обмен между народами можно изучать по находкам. Если сосуд привезли издалека, это говорит о перемещении вещи. Чтобы понять, кто её привёз и как часто происходил обмен, нужны дополнительные находки.",
    figure: { kind: "iberia", alt: "Esquema das áreas aproximadas de presença de Iberos, Celtas e Celtiberos.", alt_ru: "Приблизительные области расселения иберов, кельтов и кельтиберов." },
    extra: [{ title: "Ler um objeto como fonte de comércio", blocks: ["Uma ânfora encontrada junto de um porto peninsular pode ter transportado produtos pelo Mediterrâneo. Para investigar a sua origem, um arqueólogo pode comparar a forma e a argila com exemplares encontrados noutros lugares. A presença de vários objetos semelhantes em camadas da mesma época reforça a hipótese de contactos regulares."] }]
  },
  "02-08": {
    supportRu: "Римское завоевание длилось долго. После него жизнь менялась через дороги, города, торговлю и распространение латыни. В разных местах эти изменения шли по-разному.",
    comparison: {
      caption: "Como podemos observar a romanização?",
      headers: ["Vestígio", "Mudança que ajuda a investigar"],
      rows: [["Estrada", "Circulação de tropas, mercadorias e pessoas."], ["Inscrição em latim", "Uso público da língua em certos contextos."], ["Edifício de termas", "Presença de práticas romanas de convívio e higiene."]]
    },
    extra: [{ title: "Conquista e mudanças no quotidiano", blocks: ["A conquista é o processo de impor controlo militar e político. A romanização envolve mudanças na língua, nas práticas e na organização do território ao longo do tempo. Em Conímbriga, as ruínas de casas e termas dão pistas sobre a vida urbana. Para saber como viviam as populações rurais, seria preciso estudar também vestígios fora das cidades."] }],
    apply: ["Que vestígio permite investigar diretamente o uso público do latim?", ["Uma inscrição em latim", "O traçado de uma estrada", "Uma canalização"], "Uma inscrição em latim", "A inscrição preserva palavras escritas e mostra um contexto em que a língua era usada."]
  },

  "01-01": {
    supportRu: "Глобус помогает понять форму Земли, а карта — найти нужное место. Экватор делит Землю на северное и южное полушария. Параллели помогают определить широту, а меридианы — долготу. По условным знакам узнаём, что показано на карте, по масштабу — как далеко один объект от другого.",
    figure: { kind: "earth-grid", alt: "Esquema do globo com polos, equador, paralelos e meridiano de Greenwich.", alt_ru: "Схема глобуса с полюсами, экватором, параллелями и меридианом Гринвича." },
    comparison: {
      caption: "Escolher uma representação conforme a pergunta",
      headers: ["Representação", "Quando a usar", "Exemplo"],
      rows: [
        ["Globo", "Para observar a forma da Terra e a rede de paralelos e meridianos.", "Localizar o equador e os polos."],
        ["Planisfério", "Para ver continentes e oceanos numa só imagem.", "Localizar a Europa e o Atlântico."],
        ["Mapa regional", "Para ver pormenores e calcular distâncias.", "Medir um trajeto na Península Ibérica."]
      ]
    },
    extra: [
      { title: "A rede de linhas no globo", blocks: ["Os polos marcam os extremos do eixo de rotação da Terra. O equador é o paralelo de referência: tem latitude 0°. Os restantes paralelos ajudam a medir a latitude a norte ou a sul. Os meridianos ligam os polos; a longitude mede-se a este ou a oeste do meridiano de Greenwich, que tem longitude 0°.", "Para localizar um ponto, é preciso combinar as duas coordenadas. Dois lugares podem estar à mesma latitude e ter longitudes diferentes, tal como duas casas podem estar na mesma rua em posições diferentes."] },
      { title: "De um mapa do mundo a um percurso", blocks: ["Começa no planisfério: encontra a Europa e o Atlântico. Num mapa da Europa, procura a Península Ibérica a sudoeste. Num mapa regional, identifica Portugal continental a oeste de Espanha e localiza os Açores e a Madeira num mapa atlântico. Para descrever um percurso, usa orientação, legenda e escala.", "Exemplo: num mapa a 1:100 000, 1 cm equivale a 1 km. Se o percurso medido no mapa tem 4 cm, corresponde a 4 km. Mede o traçado do caminho quando queres saber a distância percorrida."] }
    ],
    apply: ["Tens de descobrir o comprimento de um percurso entre duas aldeias. Qual é a melhor escolha?", ["Um mapa regional com escala", "Um globo sem escala visível", "Um planisfério sem legenda"], "Um mapa regional com escala", "A escala permite converter a medida do percurso no mapa em distância real."]
  },
  "01-05": {
    supportRu: "Рельеф влияет на направление рек и местный климат. На карте разные слои показывают разные признаки. Высота обозначается цветом или линиями, река — линией, а заповедник — границей территории. Сопоставь карты, прежде чем объяснять, почему ландшафты различаются.",
    comparison: {
      caption: "Como interpretar a geografia física num mapa",
      headers: ["Elemento", "Representação possível", "Pergunta"],
      rows: [
        ["Relevo", "Cores por altitude", "Onde começa a descida para o litoral?"],
        ["Hidrografia", "Linhas para rios e limites de bacia", "Para onde escoa a água?"],
        ["Clima", "Áreas coloridas segundo a precipitação", "Que zonas recebem mais chuva?"],
        ["Vegetação", "Manchas e símbolos na legenda", "Onde predominam espécies adaptadas a verões secos?"]
      ]
    },
    extra: [{ title: "Cruzar informação e interpretar a paisagem", blocks: ["Compara uma carta de altitude com uma carta de rios. Na Península Ibérica, o Douro e o Tejo nascem em Espanha, atravessam Portugal e desaguam no Atlântico. Seguir a linha do rio permite relacionar o interior peninsular com o litoral. A cor de uma mancha varia conforme o tema do mapa: num mapa de relevo pode indicar altitude, num mapa climático pode indicar precipitação.", "Compara agora o noroeste atlântico, geralmente mais húmido, com áreas mediterrânicas de verão seco. A disponibilidade de água ajuda a explicar diferenças de vegetação, mas o solo, a altitude e os usos do território também contam. Por isso, vestígios de cultivo ou incêndio numa paisagem não se explicam apenas pelo clima."] }],
    apply: ["Para saber se um vale reúne a água de vários afluentes, que informação precisas de cruzar?", ["Rios e relevo", "Fronteiras e nomes de cidades", "Apenas o título do mapa"], "Rios e relevo", "As linhas dos rios e as diferenças de altitude ajudam a reconhecer o escoamento e os limites da bacia."]
  }
};

const HGP5_GROUPS = HGP5_SEQUENCES.flatMap((ranges, unitIndex) => ranges.map(([first, last, title]) => {
  const unit = String(unitIndex + 1).padStart(2, "0");
  const key = unit + "-" + String(first).padStart(2, "0");
  const id = "HGP5.AULA." + key;
  const selected = HGP5_STUDY.filter(([code]) => {
    const [, group, number] = code.split(".");
    return group === unit && Number(number) >= first && Number(number) <= last;
  });
  const linked = selected.map(([code]) => HGP5_CATALOG.find(entry => entry.id === code));
  const terms = selected.map(([code, , , pt, definition, ru, explanation_ru], index) => {
    const existing = linked[index].material?.terms[0];
    if (existing) return existing;
    const term = code.toLowerCase() + ".conceito";
    HGP_WORDS[term] ??= { pt, explanation_pt: definition, ru, explanation_ru };
    return term;
  });
  const exploration = HGP5_EXPLORATIONS[key] ?? {};
  const practice = selected.slice(0, 2).map(([code, , , pt, definition, , explanation_ru], index) => {
    const options = [...new Set([pt, ...selected.filter(row => row[0] !== code).map(row => row[3])])].slice(0, 3);
    if (index === 0) options.push(options.shift());
    return { id: id + ".E" + index, prompt: "Identifica o conceito.", parts: [
      { id: "conceito", prompt: definition, options, answers: [pt], explanation: definition, explanation_ru, term: terms[index] }
    ] };
  });
  const checks = [selected.at(-2), selected.at(-1)].map(([, , text, , , , , prompt, answer], index) => ({
    id: id + ".V" + index, prompt: "Revê a matéria.", parts: [{ id: "resposta", prompt, answers: [answer], explanation: text }]
  }));
  if (exploration.apply) {
    const [prompt, options, answer, explanation] = exploration.apply;
    checks.push({ id: id + ".V2", prompt: "Aplica a um caso novo.", parts: [{ id: "resposta", prompt, options, answers: [answer], explanation }] });
  }
  return {
    id, title, year: "5", subject: "hgp", slug: "aula-" + key, topic: HGP5_UNITS[unitIndex],
    curriculum: { url: "https://dge.mec.pt/sites/default/files/5_hgp.pdf" },
    material: {
      id, title, terms: [...new Set(terms)], related: linked.filter(entry => !entry.material),
      theory: [...selected.map(([, title, body]) => ({ title, blocks: [body] })), ...(exploration.extra ?? [])],
      supportRu: exploration.supportRu,
      figure: exploration.figure,
      comparison: exploration.comparison,
      activities: [...practice, ...checks]
    }
  };
}));
