export interface Proyecto {
  id: number;
  nombreProyecto: string;
  imagen: string;
  imagenesExtra?: string[]; 
  cliente:string;
  team?: string;
  etiquetas: string;
  año: string;
  descripcion: string;
}

export const proyectos: Proyecto[] = [
  
{
    id: 0,
    nombreProyecto: "Article The Mindful Designer",
    imagen: "mockup_revista43,44,45.jpg",
    imagenesExtra: ["mockup_revista-pag46,47.jpg", "mockup_revista-pag48.jpg","mockup-2-dospaginas46,47.jpg" , "mockup-3-pagina48.jpg", "mockup-2 -primeras páginas.jpg"],
    cliente: "Client: University Project",
    etiquetas: "Tags: Editorial Design, Typography",
    año: "Year: 2026",
    descripcion: "Academic project carried out in the Typography course. The exercise consisted of laying out an article focused on designers' mental health, with a primarily typographical approach. The proposal is based on the use of typographical hierarchy, reading rhythm and composition to reinforce the content of the text, limiting the use of graphic resources to a single illustration, as established by the project guidelines."
  },
  {
    id: 1,
    nombreProyecto: "Little Women Book Design",
    imagen: "MOCKUP_PORTADAFULL.jpg",
    imagenesExtra: ["mockup_mujercitas1.jpg", "mockup_guardas.jpg", "MOCKUP_DOBLEPAGINA.jpg", "MOCKUP_PAGINATEXTO.jpg", "doblepagina_mujercitas_lista.png", "ilustracióntexto_mujercitas_listo2.png"],
    cliente: "Client:University Project",
    etiquetas: "Tags: Illustration, Editorial Design",
    año: "Year: 2025",
    descripcion: "Academic project developed in the illustration, languages and techniques course based on the novel Little Women.The proposal is based on the importance of the letter as a narrative element within the work, using this resource as a conceptual and graphic basis throughout the project.The illustrations are simple and restrained, prioritising the atmosphere and everyday moments to reflect the humble nature of the novel."
  },
  {
    id: 2,
    nombreProyecto: "Crefad 2026",
    imagen: "MOCKUP_CARTEL_LAT.jpg",
    imagenesExtra: ["MOCKUP_CARTELCONGRESO_LATERAL.jpg", "MOCKUP_CARTELCONGRESO.jpg", "MOCKUP_PROYECTO3_GRUPO7.jpg", "PROYECTO3_GRUPO7_CMYK_Mesa de trabajo 1.jpg","LOGOTIPO_GRUPO7_NEGRO-chico.jpg", "LOGOTIPO_GRUPO7_BLANCO-chico.jpg" ],
    cliente: "Client: First Ibero-American Congress on Digital Creation and Production",
    team: "Team: Vanesa Fernández, Josefina Vallini",
    etiquetas: "Tags: Event Organization, Typography",
    año: "Year: 2025",
    descripcion: "Academic project developed in the Typography course. The exercise consisted of designing a purely typographic poster and creating the logo for the First Ibero-American Congress on Digital Creation and Production (CREFAD 2026), a real university commissioned project. The proposal focuses on typography as the main communications resource, working on hierarchy, composition and visual balance to convey the technological and academic nature of the congress."
  },
  {
    id: 3,
    nombreProyecto: "MOOD: A board game",
    imagen: "mood1.jpg",
    imagenesExtra: ["mood2.jpg", "mood3.jpg", "mood4.jpg", "mood5.jpg"],
    cliente: "Client: University Project",
    team: "Team: Natalia Alarcón, Álex Pérez, Josefina Vallini",
    etiquetas: "Tags: Packaging, Illustration, Visual Identity, Photography",
    año: "Year: 2025",
    descripcion: "Academic project developed in the second cross-disciplinary module carried out in the second semester of Design and Creative Technologies, combining the subjects of Fundamentals of Design, Fundamentals of Volume and Fundamentals of Digital Imaging. This real-life assignment consisted of the complete creation of a psychology-themed board game, initially proposed to provide emotional support to those affected by the DANA in Valencia, although from a more general perspective. The proposal focuses on the combination of typography, illustration, 3D elements and photography, working with hierarchies, composition and visual balance to convey the light-hearted concept of this board game."
  },
]
  