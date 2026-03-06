export interface Character {
  id: number;
  nomen: string;
  imago: string;
  quote: string;
  descriptione: string;
}

export const characters: Character[] = [
  {
    id: 0,
    nomen: "",
    imago: "abe.png",
    quote: "¿Por qué me evitan? ¿Mi rostro marchito te recuerda el sombrío espectro de la muerte?",
    descriptione: "Es un anciano, a menudo un poco entrometido, con sentido del humor y una gran tendencia a decir ridiculeces. Es un veterano de la Segunda Guerra Mundial que se retiró de su trabajo como músico de Orquesta de Jazz, sólo para encontrar que ya no eran una gran cosa. Abe lucha con un alcoholismo crónico y está muy vinculado a la explotación laboral."
  },

  {
    id: 1,
    nomen: "Moe Szyslak",
    imago: "moe.png",
    quote: "Cuando te atrape, te sacaré los ojos y te los meteré en los pantalones para que puedas ver cómo te pateo, ¿de acuerdo? ¡A continuación usaré tu lengua para pintar mi barco!",
    descriptione: "Es un hombre áspero y malhumorado, generalmente malicioso y desagradable con la mayoría de los clientes que entran en su bar o en el Kwik e Mart."
  },
  
  {
    id: 2,
    nomen: "Milhouse Van Houten",
    imago: "milhouse.png",
    quote: "¿Recuerdas la ocasión cuando se comió mi pez dorado? Y mentiste y dijiste que nunca tuve un pez dorado. Entonces, ¿por qué tomé el cuenco, Bart? ¿Por qué tuve el cuenco?",
    descriptione: "El mejor amigo de Bart Simpson, y también es el hijo de Kirk y Luann Van Houten. Milhouse es algo torpe, exige comida basura, y suele recibir el repudio tanto de los adultos como de otros niños de la primaria, sin embargo es un compañero leal para Bart."
  },
  
  {
    id: 3,
    nomen: "Troy McClure",
    imago: "troy.png",
    quote: "¡Ah! El licor dulce alivia el dolor",
    descriptione: "Está asociado principalmente a la industria del entretenimiento, y usualmente se presenta como un actor en búsqueda de su próximo gran trabajo. Aparece comúnmente en escenas de introducción de películas o programas de TV, en los que habla de sus demostrados logros precedidos por ¿alguien se acuerda de mí en…?"
  },

]