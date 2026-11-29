import React from 'react';
import { useReveal } from '@/hooks/useReveal';

// L-en-tete de section etait recopie a l-identique dans Projects, Skills
// et Contact — surtitre, titre, sous-titre — avec a chaque fois ses
// propres marges. Trois copies divergent des la premiere retouche ;
// celle-ci est la seule.
// `as="h1"` quand l-en-tete est le titre de la page (Contact, 404) : le style
// vient de .t-title-1, pas de la balise, donc rien ne change a l-ecran.
const SectionHead = ({ eyebrow, icon, title, subtitle, reveal = true, as: Heading = 'h2' }) => {
  const revealRef = useReveal();

  return (
    <header ref={reveal ? revealRef : undefined} className={`flex flex-col items-center text-center${reveal ? ' reveal' : ''}`}>
      {eyebrow && (
        <span className="eyebrow">
          {icon}
          {eyebrow}
        </span>
      )}
      <Heading className="t-title-1" style={{ marginTop: eyebrow ? 20 : 0 }}>{title}</Heading>
      {subtitle && (
        <p className="t-lead" style={{ marginTop: 14, maxWidth: '34rem' }}>{subtitle}</p>
      )}
    </header>
  );
};

export default SectionHead;
