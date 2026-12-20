import {
  calculatePackPricing,
  FIXED_PACK_PRICES,
  formatBRL,
  PACK_LABELS,
  PACK_SIZES,
  PRICE_BY_PACK,
  PRICE_TABLE_ROWS,
  UNIT_BASE_PRICE,
} from '../config/pricing'
import {
  ColorName,
  ColorOption,
  MaterialType,
  PackSize,
  Product,
  SizeOption,
} from '../types/store'

export {
  calculatePackPricing,
  FIXED_PACK_PRICES,
  formatBRL,
  PACK_LABELS,
  PACK_SIZES,
  PRICE_BY_PACK,
  PRICE_TABLE_ROWS,
  UNIT_BASE_PRICE,
}

export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}

export const AVAILABLE_MATERIALS: MaterialType[] = ['Cotton', 'Microfibra']

export const AVAILABLE_COLORS: ColorOption[] = [
  { name: 'Branco', hex: '#f8fafc', image: assetUrl('images/cueca-branco.jpg') },
  { name: 'Preto', hex: '#111827', image: assetUrl('images/cueca-preto.jpg') },
  { name: 'Azul Escuro', hex: '#172554', image: assetUrl('images/cueca-azul-escuro.jpg') },
]

export const COLOR_IMAGE_MAP: Record<ColorName, string> = {
  Branco: assetUrl('images/cueca-branco.jpg'),
  Preto: assetUrl('images/cueca-preto.jpg'),
  'Azul Escuro': assetUrl('images/cueca-azul-escuro.jpg'),
}

export const KIT_PACKAGE_IMAGES: Record<PackSize, string> = {
  1: assetUrl('images/cueca-preto.jpg'),
  3: assetUrl('images/kit-3-pacote.jpg'),
  6: assetUrl('images/kit-6-pacote.jpg'),
  12: assetUrl('images/kit-12-pacote.jpg'),
}

export const AVAILABLE_SIZES: SizeOption[] = [
  'P',
  'M',
  'G',
  'GG',
  'Plus Size (sob encomenda)',
]

export const PLUS_SIZE_OPTION: SizeOption = 'Plus Size (sob encomenda)'

export const MATERIAL_DESCRIPTIONS: Record<MaterialType, string> = {
  Cotton: 'Tecido Cotton confortável para o dia a dia, com cós elástico Basic For Man.',
  Microfibra: 'Tecido Microfibra leve e flexível, com cós elástico Basic For Man.',
}

export function isValidColor(value: string): value is ColorName {
  return value === 'Branco' || value === 'Preto' || value === 'Azul Escuro'
}

export function isValidSize(value: string): value is SizeOption {
  return (
    value === 'P' ||
    value === 'M' ||
    value === 'G' ||
    value === 'GG' ||
    value === 'Plus Size (sob encomenda)'
  )
}

export function isValidMaterial(value: string): value is MaterialType {
  return value === 'Cotton' || value === 'Microfibra'
}

const p1 = PRICE_BY_PACK[1]
const p3 = PRICE_BY_PACK[3]
const p6 = PRICE_BY_PACK[6]
const p12 = PRICE_BY_PACK[12]

export const PRODUCTS: Product[] = [
  {
    id: 'boxer-basic-cotton',
    name: 'Boxer Basic — Cotton',
    subtitle: 'Tecido Cotton confortável nas cores Branco, Preto e Azul Escuro',
    category: 'Cotton',
    defaultMaterial: 'Cotton',
    allowMaterialSwitch: false,
    descriptionByMaterial: MATERIAL_DESCRIPTIONS,
    baseRetailUnitPrice: UNIT_BASE_PRICE,
    image: assetUrl('images/cueca-preto.jpg'),
    useColorImage: true,
    defaultColor: 'Preto',
    badge: 'Cotton',
    featuredPack: 1,
    description: `Cueca Boxer Basic confeccionada em tecido Cotton, disponível por unidade (${p1.formattedPackPrice}) ou em pacotes fechados de 3, 6 ou 12 unidades.`,
    highlights: [
      'Material: Cotton',
      'Cores: Branco, Preto e Azul Escuro',
      'Enviada em pacote fechado (não vai em caixa)',
      'Tamanhos: P, M, G, GG e Plus Size (sob encomenda)',
    ],
    colors: AVAILABLE_COLORS,
  },
  {
    id: 'boxer-basic-microfibra',
    name: 'Boxer Basic — Microfibra',
    subtitle: 'Tecido Microfibra leve nas cores Branco, Preto e Azul Escuro',
    category: 'Microfibra',
    defaultMaterial: 'Microfibra',
    allowMaterialSwitch: false,
    descriptionByMaterial: MATERIAL_DESCRIPTIONS,
    baseRetailUnitPrice: UNIT_BASE_PRICE,
    image: assetUrl('images/cueca-azul-escuro.jpg'),
    useColorImage: true,
    defaultColor: 'Azul Escuro',
    badge: 'Microfibra',
    featuredPack: 1,
    description: `Cueca Boxer Basic confeccionada em tecido Microfibra, disponível por unidade (${p1.formattedPackPrice}) ou em pacotes fechados de 3, 6 ou 12 unidades.`,
    highlights: [
      'Material: Microfibra',
      'Cores: Branco, Preto e Azul Escuro',
      'Enviada em pacote fechado (não vai em caixa)',
      'Tamanhos: P, M, G, GG e Plus Size (sob encomenda)',
    ],
    colors: AVAILABLE_COLORS,
  },
  {
    id: 'boxer-basic-branco',
    name: 'Boxer Basic — Branco',
    subtitle: 'Modelo Branco disponível em Cotton ou Microfibra, avulso ou em kit',
    category: 'Cotton',
    defaultMaterial: 'Cotton',
    allowMaterialSwitch: true,
    descriptionByMaterial: MATERIAL_DESCRIPTIONS,
    baseRetailUnitPrice: UNIT_BASE_PRICE,
    image: assetUrl('images/cueca-branco.jpg'),
    useColorImage: true,
    defaultColor: 'Branco',
    badge: 'Cotton / Microfibra',
    featuredPack: 1,
    description: `Cueca Boxer Basic na cor Branca com cós azul escuro Basic For Man. Disponível em Cotton ou Microfibra, por unidade (${p1.formattedPackPrice}) ou em pacotes fechados de 3, 6 e 12 unidades.`,
    highlights: [
      'Escolha o material: Cotton ou Microfibra',
      `Unidade ${p1.formattedPackPrice} ou Kits 3, 6 e 12`,
      'Enviada em pacote fechado (sem caixa)',
      'Tamanhos: P, M, G, GG e Plus Size (sob encomenda)',
    ],
    colors: AVAILABLE_COLORS,
  },
  {
    id: 'kit-3-pacote-fechado',
    name: 'Kit 3 Cuecas',
    subtitle: `Pacote fechado com 3 unidades — ${p3.formattedPackPrice} (${p3.formattedUnitPrice} por cueca)`,
    category: 'Pacotes Fechados',
    defaultMaterial: 'Cotton',
    allowMaterialSwitch: true,
    descriptionByMaterial: MATERIAL_DESCRIPTIONS,
    baseRetailUnitPrice: UNIT_BASE_PRICE,
    image: assetUrl('images/kit-3-pacote.jpg'),
    useColorImage: false,
    defaultColor: 'Preto',
    badge: `Kit 3 • ${p3.formattedPackPrice}`,
    featuredPack: 3,
    description:
      'Kit com 3 cuecas Boxer Basic em pacote fechado (não acompanha caixa). Escolha o tecido Cotton ou Microfibra, a cor e o tamanho.',
    highlights: [
      `Kit 3 por ${p3.formattedPackPrice} (${p3.formattedUnitPrice} por unidade)`,
      'Pacote fechado (sem caixa)',
      'Disponível em Cotton ou Microfibra',
      'Cores Branco, Preto e Azul Escuro • P ao GG + Plus Size',
    ],
    colors: AVAILABLE_COLORS,
  },
  {
    id: 'kit-6-pacote-fechado',
    name: 'Kit 6 Cuecas',
    subtitle: `Pacote fechado com 6 unidades — ${p6.formattedPackPrice} (${p6.formattedUnitPrice} por cueca)`,
    category: 'Pacotes Fechados',
    defaultMaterial: 'Microfibra',
    allowMaterialSwitch: true,
    descriptionByMaterial: MATERIAL_DESCRIPTIONS,
    baseRetailUnitPrice: UNIT_BASE_PRICE,
    image: assetUrl('images/kit-6-pacote.jpg'),
    useColorImage: false,
    defaultColor: 'Azul Escuro',
    badge: `Kit 6 • ${p6.formattedPackPrice}`,
    featuredPack: 6,
    description:
      'Kit com 6 cuecas Boxer Basic em pacote fechado (não acompanha caixa). Escolha entre Cotton ou Microfibra nas cores Branco, Preto ou Azul Escuro.',
    highlights: [
      `Kit 6 por ${p6.formattedPackPrice} (${p6.formattedUnitPrice} por unidade)`,
      'Pacote fechado (sem caixa)',
      'Disponível em Cotton ou Microfibra',
      'Cores Branco, Preto e Azul Escuro • P ao GG + Plus Size',
    ],
    colors: AVAILABLE_COLORS,
  },
  {
    id: 'kit-12-pacote-fechado',
    name: 'Kit 12 Cuecas',
    subtitle: `Pacote fechado com 12 unidades — ${p12.formattedPackPrice} (${p12.formattedUnitPrice} por cueca)`,
    category: 'Pacotes Fechados',
    defaultMaterial: 'Cotton',
    allowMaterialSwitch: true,
    descriptionByMaterial: MATERIAL_DESCRIPTIONS,
    baseRetailUnitPrice: UNIT_BASE_PRICE,
    image: assetUrl('images/kit-12-pacote.jpg'),
    useColorImage: false,
    defaultColor: 'Preto',
    badge: `Kit 12 • ${p12.formattedPackPrice}`,
    featuredPack: 12,
    description:
      'Kit com 12 cuecas Boxer Basic em pacote fechado (não acompanha caixa). Ideal para compras no varejo ou atacado em Cotton ou Microfibra.',
    highlights: [
      `Kit 12 por ${p12.formattedPackPrice} (${p12.formattedUnitPrice} por unidade)`,
      'Pacote fechado (sem caixa)',
      'Disponível em Cotton ou Microfibra',
      'Varejo e Atacado • P ao GG + Plus Size (sob encomenda)',
    ],
    colors: AVAILABLE_COLORS,
  },
]
