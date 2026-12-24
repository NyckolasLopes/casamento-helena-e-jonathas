import React from 'react';
import { FloralCorner, MonogramHJ } from './BotanicalArt';
import { EditorialReveal } from './MotionPrimitives';

const MENU_COLUMNS = [
  [
    {
      title: 'Entradas',
      note: '',
      items: [
        'Pão de alho',
        'Pão parrilheiro',
        'Linguiça campeira',
        'Coração de frango',
        'Queijo coalho com mel',
        'Batata assada coberta com creme de gorgonzola, azeite de oliva, bacon em cubos e cebolinha verde.',
        'Provoleta: provolone assado com cobertura de Sweet Chilli de pimenta e adobo.',
      ],
    },
    {
      title: 'Mini saladas',
      note: '(passadas em cumbucas)',
      items: ['Batata inglesa e maionese', 'Mix de folhas nobres'],
    },
  ],
  [
    {
      title: 'Carnes',
      note: '(tábua de carnes passada)',
      items: [
        'Sobrecoxa desossada',
        'Vazio ao creme de gorgonzola',
        'Entrecot finalizado com calda de manteiga e alecrim',
        'Assado de tiras ao pesto',
        'Entranha barbecue de goiabada',
        'Picanha em tiras',
        'Matambrito suíno à la pizza',
        'Cordeiro com geleia de hortelã',
        'Cebola assada',
      ],
    },
    {
      title: 'Iguarias quentes',
      note: '(passado)',
      items: [
        'Polenta frita',
        'Pimentão recheado',
        'Aipim frito',
        'Purê de moranga',
        'Massa penne aos quatro-queijo',
        'Massa penne ao sugo',
        'Arroz biro biro',
      ],
    },
  ],
  [
    {
      title: 'Sobremesa',
      note: '',
      items: [
        'Petit de doce de leite com flor de sal e sorvete de creme',
        'Mesa de doces finos',
      ],
    },
    {
      title: 'Lanche da madrugada',
      note: '',
      items: ['Hamburguinho + fritas'],
    },
    {
      title: 'Bebidas',
      note: '',
      items: [
        'Refri normal e zero',
        'Água com e sem gás',
        'Suco',
        'Cerveja Heineken e Heineken Zero',
      ],
    },
  ],
];

export const MenuSection: React.FC = () => {
  return (
    <section id="cardapio" className="section">
      <div className="container">
        <EditorialReveal className="section-header">
          <span className="section-num-tag">03 · Cardápio</span>
          <h2 className="section-heading">Menu da Celebração</h2>
          <p className="section-subheading" style={{ maxWidth: '560px' }}>
            Sabores pensados com carinho para celebrarmos juntos do entardecer até a madrugada.
          </p>
        </EditorialReveal>

        {/* Cardápio impresso de 3 colunas fiel ao 06 Cardápio • parte interna */}
        <EditorialReveal delay={0.1}>
          <div className="trifold-menu">
            <div className="trifold-menu__floral-bl">
              <FloralCorner variant="bl" />
            </div>
            <div className="trifold-menu__floral-br">
              <FloralCorner variant="br" />
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '34px',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <MonogramHJ size={36} />
              <span className="eyebrow" style={{ letterSpacing: '0.28em' }}>
                MENU · 24 | ABRIL | 2027
              </span>
            </div>

            <div className="trifold-menu__grid">
              {MENU_COLUMNS.map((col, colIdx) => (
                <div key={colIdx} className="trifold-menu__col">
                  {col.map((group) => (
                    <div key={group.title}>
                      <h3 className="trifold-menu__group-title">{group.title}</h3>
                      {group.note && <p className="trifold-menu__group-note">{group.note}</p>}
                      <div className="trifold-menu__rule" />
                      <ul className="trifold-menu__list">
                        {group.items.map((item) => (
                          <li key={item} className="trifold-menu__item">
                            <span className="trifold-menu__bullet" aria-hidden="true">
                              •
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
