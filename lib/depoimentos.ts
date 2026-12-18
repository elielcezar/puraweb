/** Depoimentos de clientes: usados na home (Testimonials) e na página de loja online */
export type Depoimento = {
  name: string;
  role: string;
  content: string;
  rating: number;
  location: string;
};

export const DEPOIMENTOS: Depoimento[] = [
    {
        name: "Mariana Santos",
        role: "Proprietária de Salão de Beleza",
        content: "Meu salão ganhou uma presença online incrível! O site ficou lindo e minhas clientes adoraram poder agendar pelo WhatsApp direto da página. Já recebi várias clientes novas que me encontraram pelo Google.",
        rating: 5,
        location: "Curitiba, PR"
    },
    {
        name: "Roberto Mendes",
        role: "Advogado",
        content: "Profissionalismo do início ao fim. O site transmite exatamente a seriedade que meu escritório precisa.",
        rating: 5,
        location: "São Paulo, SP"
    },
    {
        name: "Fernanda Lima",
        role: "Nutricionista",
        content: "Finalmente tenho um site que mostra meu trabalho de forma profissional! A integração com o Instagram ficou perfeita e o botão do WhatsApp facilita muito o contato dos pacientes. Super recomendo a Pura Web!",
        rating: 5,
        location: "Belo Horizonte, MG"
    },
    {
        name: "Carlos Eduardo",
        role: "Dono de Restaurante",
        content: "O cardápio digital integrado ao site foi um diferencial enorme. Clientes consultam antes de vir e já chegam sabendo o que pedir.",
        rating: 5,
        location: "Rio de Janeiro, RJ"
    },
    {
        name: "Juliana Ferreira",
        role: "Personal Trainer",
        content: "Eu tinha medo de investir em um site, mas a Pura Web me mostrou que era mais acessível do que eu imaginava. O resultado superou todas as expectativas! Meus alunos adoram acessar os treinos e tirar dúvidas pelo site.",
        rating: 5,
        location: "Porto Alegre, RS"
    },
    {
        name: "André Souza",
        role: "Fotógrafo",
        content: "Meu portfólio online ficou simplesmente incrível. As fotos carregam rápido e o layout valoriza cada trabalho.",
        rating: 5,
        location: "Florianópolis, SC"
    },
    {
        name: "Patricia Oliveira",
        role: "Arquiteta",
        content: "A equipe entendeu exatamente o que eu precisava. Um site elegante que mostra meus projetos de forma impactante. Já fechei 3 projetos novos com clientes que me encontraram pelo site!",
        rating: 5,
        location: "Curitiba, PR"
    },
    {
        name: "Thiago Martins",
        role: "Corretor de Imóveis",
        content: "Antes eu dependia só de portais. Agora tenho meu próprio site com todos os imóveis e os clientes me veem como mais profissional.",
        rating: 5,
        location: "Brasília, DF"
    },
    {
        name: "Camila Rocha",
        role: "Confeiteira",
        content: "Minha confeitaria cresceu demais depois do site! Consigo mostrar todos os bolos, doces e os clientes fazem encomenda direto pelo WhatsApp. O catálogo de produtos é atualizado facilmente. Melhor investimento que fiz!",
        rating: 5,
        location: "Joinville, SC"
    },
    {
        name: "Lucas Almeida",
        role: "Dentista",
        content: "Atendimento excepcional! Tiraram todas as minhas dúvidas e entregaram um site moderno e funcional para meu consultório.",
        rating: 5,
        location: "Campinas, SP"
    },
    {
        name: "Renata Campos",
        role: "Professora de Inglês",
        content: "O site me ajudou a profissionalizar meu trabalho como professora particular. Agora tenho uma página com minha metodologia, valores e depoimentos de alunos. A credibilidade aumentou muito!",
        rating: 5,
        location: "Curitiba, PR"
    },
    {
        name: "Marcos Paulo",
        role: "Mecânico",
        content: "Nunca imaginei que uma oficina mecânica precisasse de site, mas depois que fiz, vi a diferença. Apareço no Google Maps e recebo clientes novos toda semana.",
        rating: 5,
        location: "Londrina, PR"
    }
];
