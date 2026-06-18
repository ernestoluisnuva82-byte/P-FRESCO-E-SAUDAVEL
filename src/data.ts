import { Testimonial, Benefit, Step, Bonus, FAQItem, QuizQuestion } from './types';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Sônia Medeiros",
    age: 42,
    location: "Belo Horizonte - MG",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5,
    durationOfProblem: "6 anos sofrendo em família",
    highlight: "O quarto inteiro ficava com cheiro azedo, hoje é só frescor!",
    text: "Meu marido e meu filho mais velho sofriam de chulé crônico há anos. Eu já tinha comprado todos os tipos de sprays e talcos caros da farmácia, mas o cheiro voltava com força total in poucas horas de uso. Decidi dar uma chance ao guia por ser baratinho, e logo na primeira aplicação do protocolo caseiro, o milagre aconteceu. Já faz dois meses que zero odor se faz presente aqui em casa!",
  },
  {
    id: "t2",
    name: "Renato Gois",
    age: 28,
    location: "Porto Alegre - RS",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5,
    durationOfProblem: "Vergonha crônica de tirar o calçado",
    highlight: "Finalmente tenho paz para ir para a academia ou casa de amigos",
    text: "Eu tinha literalmente pavor de receber convites para ir de visita à casa de alguém onde precisasse tirar os sapatos, ou na academia após o treino. O cheiro era insuportável e estragava meus sapatos novos de couro em semanas. Segui o método de 15 dias com ingredientes de mercado que custaram menos de R$ 12. Minha pele cicatrizou, o suor excessivo normalizou e o mau odor sumiu totalmente. Recomendo de olhos fechados.",
  },
  {
    id: "t3",
    name: "Juliana Faria",
    age: 35,
    location: "Campinas - SP",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5,
    durationOfProblem: "Filho adolescente com odor nos tênis",
    highlight: "Ensina receitas incrivelmente eficientes com materiais comuns",
    text: "Como mãe de atleta de futebol, eu já não sabia o que fazer com as chuteiras do meu filho. O odor impregnava a lavanderia inteira. O Bônus de Higienização de Calçados que veio junto com o guia principal é incrível! Apliquei nos tênis dele e as bactérias sumiram de forma simples, sem estragar os tecidos. Um alívio para qualquer lar!",
  },
  {
    id: "t4",
    name: "Marcos Vinicius",
    age: 51,
    location: "Leiria - Portugal",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120",
    rating: 5,
    durationOfProblem: "Mais de 15 anos usando sprays",
    highlight: "Melhor investimento que já fiz para minha saúde diária",
    text: "Sofri com chulé a vida inteira. Pensava que era culpa do meu tipo de pele e suor. Quando li a explicação científica de que os desodorantes químicos de farmácia pioram o problema ao entupir os poros e desequilibrar o pH natural, a minha ficha caiu. O guia ensina um ritual rápido pré-banho que resolve o problema na raiz. Adeus chulé de vez!",
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: "b1",
    title: "Economia Inteligente",
    description: "Esqueça os talcos e sprays caros de farmácia que oferecem apenas alívio temporário e custam fortunas. Nosso método resolve na raiz usando fórmulas naturais potentes.",
    iconName: "TrendingDown"
  },
  {
    id: "b2",
    title: "Ingredientes Acessíveis",
    description: "Você provavelmente já tem 90% dos itens na sua despensa de cozinha ou armário do banheiro. Se precisar comprar algo, gastará menos de R$ 15 no mercado da esquina.",
    iconName: "Sparkles"
  },
  {
    id: "b3",
    title: "Efeito Rápido",
    description: "Você começará a notar uma drástica redução da umidade e do odor forte nos primeiros 15 a 30 dias de aplicação prática do protocolo de 15 a 25 minutos diários.",
    iconName: "Zap"
  },
  {
    id: "b4",
    title: "Combate as Bactérias de Raiz",
    description: "Não mascaramos o cheiro. O plano ataca diretamente as colônias de micro-organismos que prosperam no suor dos pés, restaurando a barreira defensiva natural da sua pele.",
    iconName: "ShieldCheck"
  },
  {
    id: "b5",
    title: "Para Toda a Família",
    description: "Perfeito para adultos, idosos, crianças ativas e adolescentes em fase de crescimento. Uma solução dermatologicamente segura e livre de toxinas prejudiciais.",
    iconName: "Users"
  },
  {
    id: "b6",
    title: "100% Ecológico & Seguro",
    description: "Zero alumínio, parabenos, perfumes artificiais ou gases inflamáveis. Cuide do seu bem-estar diário e da sua saúde epitelial de forma totalmente pura e orgânica.",
    iconName: "Leaf"
  }
];

export const STEPS: Step[] = [
  {
    number: 1,
    title: "Desintoxicação e Reset Químico",
    duration: "Dias 1 e 2",
    description: "Remova os resíduos encrustados de desodorantes, parafina líquida e talco comercial que bloqueiam a respiração da pele e criam uma barreira de umidade onde as bactérias se reproduzem.",
    impact: "Normalização do suor residual de forma instantânea."
  },
  {
    number: 2,
    title: "Ataque Bacteriano e Estabilização de pH",
    duration: "Dias 3 a 5",
    description: "Aplicação do banho botânico regulador de pH. Esta mistura suave e equilibrada elimina as bactérias principais responsáveis pelo odor de 'queijo' e 'azedo' (Brevibacterium), sem agredir a pele sensível.",
    impact: "Redução de até 92% do odor e restabelecimento do pH saudável."
  },
  {
    number: 3,
    title: "Selagem Biológica de Longa Duração",
    duration: "Dias 6 a 15",
    description: "Criação de um escudo dermoprotetor invisível e respirável que impede a proliferação fúngica e bacteriana futura ao longo do dia, ideal para quem usa calçados abafados por muitas horas.",
    impact: "Proteção contínua contra novos surtos, mesmo sob calor intenso."
  }
];

export const BONUSES: Bonus[] = [
  {
    title: "Guia Absoluto de Higienização de Sapatos",
    originalPrice: 47,
    description: "Descubra como higienizar tênis de corrida, botas e sapatos de couro sem estragar o material, removendo os fungos e o mau odor que ficaram presos nas fibras internas para evitar a recontaminação.",
    iconName: "Sparkles"
  },
  {
    title: "O Protocolo de Hiperidrose (Suor Excessivo)",
    originalPrice: 39,
    description: "O guia prático para acalmar as glândulas sudoríparas hiperativas de forma natural, reduzindo o suor excessivo nas mãos e pés em até 70% sem tratamentos cirúrgicos invasivos ou caros.",
    iconName: "Droplets"
  },
  {
    title: "Dermocosmética Caseira Contra Micoses e Frieiras",
    originalPrice: 59,
    description: "Receitas milenares testadas a base de argilas e óleos essenciais puros para tratar frieiras e descamação entre os dedos, além de fortalecer unhas fracas afetadas por fungos oportunistas.",
    iconName: "ShieldAlert"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    question: "O guia é um livro digital ou físico?",
    answer: "O Método Pé Fresco é um livro digital (e-book informativo) em formato PDF. Assim que a sua compra for confirmada, você receberá instantaneamente um e-mail com os links para download direto no seu celular, tablet ou computador. Você pode começar a aplicar o método hoje mesmo!"
  },
  {
    id: "faq2",
    question: "Preciso comprar produtos caros ou difíceis de encontrar?",
    answer: "Absolutamente não! O grande segredo deste método está na sinergia e na ordem correta de aplicação de ingredientes altamente comuns, econômicos e totalmente naturais. A maioria deles provavelmente já está na sua cozinha (como bicarbonato, limão, chás ou óleos básicos). Se precisar comprar algo, não gastará mais de R$ 15 no supermercado."
  },
  {
    id: "faq3",
    question: "Em quanto tempo verei os resultados do método?",
    answer: "A maioria de nossos leitores relata uma redução drástica na umidade excessiva e no forte odor já nos primeiros 15 dias de tratamento. Seguindo o passo a passo completo por 30 dias seguidos, o odor é neutralizado em definitivo."
  },
  {
    id: "faq4",
    question: "É seguro para crianças, desportistas e idosos?",
    answer: "Sim! Por ser baseado inteiramente em misturas naturais dermo-calmantes de grau alimentar e botânico, o método é livre de parabenos, conservantes prejudiciais e alumínio irritante. É perfeito para peles sensíveis de crianças que praticam esportes, idosos e diabéticos que necessitam de cuidados especiais nos pés."
  },
  {
    id: "faq5",
    question: "E se o método não funcionar para mim?",
    answer: "Oferecemos uma Garantia Incondicional de 7 Dias. Se por qualquer motivo você achar que o método não serviu para o seu caso, ou se não notar uma melhora evidente no mau cheiro, basta nos enviar um único e-mail e devolveremos 100% do seu dinheiro investido de forma imediata, sem burocracia ou perguntas constrangedoras."
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    text: "Qual destas situações causa mais incômodo ou vergonha para você hoje?",
    options: [
      { label: "Evitar tirar os sapatos na casa de amigos, namorado ou parentes.", points: 30, description: "Bloqueio social e de intimidade." },
      { label: "O odor forte que passa para a meia e empesteia o ambiente após o trabalho.", points: 25, description: "Estresse e vergonha pública diária." },
      { label: "Sentir os pés sempre úmidos e escorregadios dentro do sapato logo de manhã.", points: 20, description: "Incômodo físico e hipersudorese." },
      { label: "Ver calçados novos de couro ou camurça ficarem inutilizáveis em poucas semanas.", points: 15, description: "Prejuízo financeiro recorrente." }
    ]
  },
  {
    id: "q2",
    text: "Como você costuma agir para disfarçar ou combater o mau odor atualmente?",
    options: [
      { label: "Uso talcos ou sprays desodorantes industriais diariamente.", points: 35, description: "Isso entope os poros capilares, piorando o acúmulo de queratina e bactérias." },
      { label: "Lavo com sabão tradicional no banho repetidamente, esfregando sem parar.", points: 20, description: "Pode remover a camada lipídica protetora e causar microfissuras na sola." },
      { label: "Uso receitas caseiras aleatórias da internet sem lógica de aplicação.", points: 15, description: "Soluções isoladas sem regulação de pH oferecem apenas alívio passageiro." },
      { label: "Geralmente não sei o que fazer, apenas sofro e lavo mais as meias.", points: 10, description: "Falta de protocolo focado no microbioma epitelial." }
    ]
  },
  {
    id: "q3",
    text: "Com que frequência você precisa usar calçados fechados (tênis, botas, sapatos)?",
    options: [
      { label: "Todos os dias da semana, por mais de 8 horas contínuas.", points: 30, description: "Cria um microclima de estufa propício para bactérias anaeróbicas." },
      { label: "Na maioria dos dias, alternando com chinelos em casa.", points: 20, description: "Ambiente abafado regular com pouca circulação de ar." },
      { label: "Apenas algumas vezes na semana, mas o chulé continua presente.", points: 15, description: "Resíduo bacteriano já colonizado na estrutura da derme dos pés." }
    ]
  }
];
