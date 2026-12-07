/**
 * Freely licensed place photos from Wikimedia Commons (CC BY / CC BY-SA).
 * The licences require attribution: always render `credit` next to the photo
 * (PhotoFigure does this when given a `credit` prop). Downloaded 2026-12-07.
 */
import type { ImageMetadata } from 'astro';
import aGuarda from '../assets/photos/commons/a-guarda.jpg';
import baiona from '../assets/photos/commons/baiona.jpg';
import caldas from '../assets/photos/commons/caldas-de-reis.jpg';
import esposende from '../assets/photos/commons/esposende.jpg';
import oia from '../assets/photos/commons/oia.jpg';
import padron from '../assets/photos/commons/padron.jpg';
import pontevedra from '../assets/photos/commons/pontevedra.jpg';
import porto from '../assets/photos/commons/porto.jpg';
import povoa from '../assets/photos/commons/povoa-de-varzim.jpg';
import redondela from '../assets/photos/commons/redondela.jpg';
import santiago from '../assets/photos/commons/santiago.jpg';
import viana from '../assets/photos/commons/viana-do-castelo.jpg';
import vigo from '../assets/photos/commons/vigo.jpg';
import vilaDoConde from '../assets/photos/commons/vila-do-conde.jpg';

type Lang = 'en' | 'es' | 'pt';

export interface PhotoCredit {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export interface PlacePhoto {
  src: ImageMetadata;
  caption: Record<Lang, string>;
  credit: PhotoCredit;
}

const C = 'https://commons.wikimedia.org/wiki/File:';
const BY_SA = (v: string) => `https://creativecommons.org/licenses/by-sa/${v}/`;
const BY = (v: string) => `https://creativecommons.org/licenses/by/${v}/`;

export const PLACE_PHOTOS: Record<string, PlacePhoto> = {
  'vila-do-conde': {
    src: vilaDoConde,
    caption: { en: 'Santa Clara aqueduct, Vila do Conde', es: 'Acueducto de Santa Clara, Vila do Conde', pt: 'Aqueduto de Santa Clara, Vila do Conde' },
    credit: { author: 'António Amen', license: 'CC BY-SA 3.0', licenseUrl: BY_SA('3.0'), sourceUrl: `${C}Vila_do_Conde-Aqueduto_de_Santa_Clara_(4).jpg` },
  },
  esposende: {
    src: esposende,
    caption: { en: 'The Cávado estuary at Esposende', es: 'La desembocadura del Cávado en Esposende', pt: 'A foz do Cávado em Esposende' },
    credit: { author: 'Joseolgon', license: 'CC BY-SA 4.0', licenseUrl: BY_SA('4.0'), sourceUrl: `${C}Rio_C%C3%A1vado_in_Esposende_(2).jpg` },
  },
  'viana-do-castelo': {
    src: viana,
    caption: { en: 'Santa Luzia sanctuary above Viana do Castelo', es: 'Santuario de Santa Luzia, sobre Viana do Castelo', pt: 'Santuário de Santa Luzia, sobre Viana do Castelo' },
    credit: { author: 'Krzysztof Golik', license: 'CC BY-SA 4.0', licenseUrl: BY_SA('4.0'), sourceUrl: `${C}Monte_de_Santa_Luzia_sanctuary_in_Viana_do_Castelo_05.jpg` },
  },
  'a-guarda': {
    src: aGuarda,
    caption: { en: 'The Iron Age hillfort on Monte Santa Tecla, A Guarda', es: 'El castro de Santa Tecla, A Guarda', pt: 'O castro de Santa Tecla, A Guarda' },
    credit: { author: 'Calaboso', license: 'CC BY-SA 4.0', licenseUrl: BY_SA('4.0'), sourceUrl: `${C}Castro_de_Santa_Tecla_en_A_Guarda.jpg` },
  },
  oia: {
    src: oia,
    caption: { en: 'Santa María de Oia monastery by the Atlantic', es: 'Monasterio de Santa María de Oia junto al Atlántico', pt: 'Mosteiro de Santa Maria de Oia junto ao Atlântico' },
    credit: { author: 'Jose Luis Cernadas Iglesias', license: 'CC BY 2.0', licenseUrl: BY('2.0'), sourceUrl: `${C}Monasterio_de_Santa_Maria_de_Oia_(Pontevedra).jpg` },
  },
  baiona: {
    src: baiona,
    caption: { en: 'The walls of Monterreal castle, Baiona', es: 'Las murallas del castillo de Monterreal, Baiona', pt: 'As muralhas do castelo de Monterreal, Baiona' },
    credit: { author: 'Luis Miguel Bugallo Sánchez (Lmbuga)', license: 'CC BY-SA 4.0', licenseUrl: BY_SA('4.0'), sourceUrl: `${C}Baiona_lmb-9.jpg` },
  },
  vigo: {
    src: vigo,
    caption: { en: 'The port and the Ría de Vigo from O Castro', es: 'El puerto y la ría de Vigo desde O Castro', pt: 'O porto e a ria de Vigo vistos do Castro' },
    credit: { author: 'Teresafs', license: 'CC BY-SA 4.0', licenseUrl: BY_SA('4.0'), sourceUrl: `${C}R%C3%ADa_de_Vigo_dende_O_Castro.jpg` },
  },
  redondela: {
    src: redondela,
    caption: { en: 'The railway viaduct over Redondela', es: 'El viaducto ferroviario de Redondela', pt: 'O viaduto ferroviário de Redondela' },
    credit: { author: 'Kanakari', license: 'CC BY-SA 3.0', licenseUrl: BY_SA('3.0'), sourceUrl: `${C}Redondela_Viadukt.jpg` },
  },
  pontevedra: {
    src: pontevedra,
    caption: { en: 'The pilgrim church of A Peregrina, Pontevedra', es: 'Santuario de la Virgen Peregrina, Pontevedra', pt: 'Santuário da Virgem Peregrina, Pontevedra' },
    credit: { author: 'Lameiro', license: 'CC BY-SA 4.0', licenseUrl: BY_SA('4.0'), sourceUrl: `${C}Pontevedra_60-04a_A_Peregrina.jpg` },
  },
  'caldas-de-reis': {
    src: caldas,
    caption: { en: 'Caldas de Reis', es: 'Caldas de Reis', pt: 'Caldas de Reis' },
    credit: { author: 'JCNazza', license: 'CC BY 3.0', licenseUrl: BY('3.0'), sourceUrl: `${C}Caldas_de_Reyes_-_panoramio_(2).jpg` },
  },
  padron: {
    src: padron,
    caption: { en: 'The Sar river and the Santiago bridge, Padrón', es: 'El río Sar y el puente de Santiago, Padrón', pt: 'O rio Sar e a ponte de Santiago, Padrón' },
    credit: { author: 'Luis Miguel Bugallo Sánchez', license: 'CC BY-SA 4.0', licenseUrl: BY_SA('4.0'), sourceUrl: `${C}2026._R%C3%ADo_Sar._Padr%C3%B3n._Galiza.jpg` },
  },
  santiago: {
    src: santiago,
    caption: { en: 'Santiago Cathedral seen from the Alameda park', es: 'La catedral de Santiago desde la Alameda', pt: 'A catedral de Santiago vista da Alameda' },
    credit: { author: 'Fernando Pascullo', license: 'CC BY-SA 4.0', licenseUrl: BY_SA('4.0'), sourceUrl: `${C}Santiago_Compostela_Cathedral_2023_-_View_from_Alameda_Park.jpg` },
  },
  porto: {
    src: porto,
    caption: { en: "Porto's Ribeira seen from Cais de Gaia", es: 'La Ribeira de Oporto desde Cais de Gaia', pt: 'A Ribeira do Porto vista do Cais de Gaia' },
    credit: { author: 'Jakub Hałun', license: 'CC BY 4.0', licenseUrl: BY('4.0'), sourceUrl: `${C}View_of_Ribeira_from_Cais_de_Gaia,_20250605_1628_9890.jpg` },
  },
  'povoa-de-varzim': {
    src: povoa,
    caption: { en: 'Colourful façades in Póvoa de Varzim', es: 'Fachadas de colores en Póvoa de Varzim', pt: 'Fachadas coloridas na Póvoa de Varzim' },
    credit: { author: 'Vitor Oliveira', license: 'CC BY-SA 2.0', licenseUrl: BY_SA('2.0'), sourceUrl: `${C}P%C3%B3voa_de_Varzim_-_Portugal_%F0%9F%87%B5%F0%9F%87%B9_(54173432520).jpg` },
  },
};

/** Stage slug → photo of the stage's destination town. */
const STAGE_PHOTO: Record<string, string> = {
  'porto-vila-do-conde': 'vila-do-conde',
  'vila-do-conde-esposende': 'esposende',
  'esposende-viana-do-castelo': 'viana-do-castelo',
  'caminha-a-guarda': 'a-guarda',
  'a-guarda-oia': 'oia',
  'oia-baiona': 'baiona',
  'baiona-vigo': 'vigo',
  'vigo-redondela': 'redondela',
  'redondela-pontevedra': 'pontevedra',
  'pontevedra-caldas-de-reis': 'caldas-de-reis',
  'caldas-de-reis-padron': 'padron',
  'padron-santiago': 'santiago',
};

export const stagePhoto = (slug: string): PlacePhoto | undefined => PLACE_PHOTOS[STAGE_PHOTO[slug]];
export const townPhoto = (slug: string): PlacePhoto | undefined => PLACE_PHOTOS[slug];

const CREDIT_LABEL: Record<Lang, string> = { en: 'Photo', es: 'Foto', pt: 'Foto' };
export const creditLabel = (lang: Lang) => CREDIT_LABEL[lang];
