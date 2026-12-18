import {
  ColorName,
  ColorOption,
  MaterialType,
  PackSize,
  Product,
  SizeOption,
} from '../types/store'

export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}

export const PACK_SIZES: PackSize[] = [1, 3, 6, 12]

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

export const UNIT_BASE_PRICE = 16.9

export const FIXED_PACK_PRICES: Record<PackSize, number> = {
  1: 16.9,
  3: 49.9,
  6: 89.9,
  12: 169.9,
}

export const PACK_LABELS: Record<PackSize, { short: string; full: string }> = {
  1: { short: '1 un', full: 'Unidade (1 un)' },
  3: { short: 'Kit 3', full: 'Kit 3 em Pacote Fechado' },
  6: { short: 'Kit 6', full: 'Kit 6 em Pacote Fechado' },
  12: { short: 'Kit 12', full: 'Kit 12 em Pacote Fechado' },
}

export const MATERIAL_DESCRIPTIONS: Record<MaterialType, string> = {
  Cotton: 'Tecido Cotton confortável para o dia a dia, com cós elástico Basic For Man.',
  Microfibra: 'Tecido Microfibra leve e flexível, com cós elástico Basic For Man.',
}

export function calculatePackPricing(packSize: PackSize) {
  const packPrice = FIXED_PACK_PRICES[packSize]
  const rawOriginalTotal = Math.round(UNIT_BASE_PRICE * packSize * 100) / 100
  const unitPrice = Math.round((packPrice / packSize) * 100) / 100
  const savings = Math.max(0, Math.round((rawOriginalTotal - packPrice) * 100) / 100)
  const discountPercent =
    rawOriginalTotal > 0 ? Math.round((savings / rawOriginalTotal) * 100) : 0

  return {
    unitPrice,
    packPrice,
    rawOriginalTotal,
    savings,
    discountPercent,
  }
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

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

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
    description:
      'Cueca Boxer Basic confeccionada em tecido Cotton, disponível por unidade (R$ 16,90) ou em pacotes fechados de 3, 6 ou 12 unidades.',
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
    description:
      'Cueca Boxer Basic confeccionada em tecido Microfibra, disponível por unidade (R$ 16,90) ou em pacotes fechados de 3, 6 ou 12 unidades.',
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
    description:
      'Cueca Boxer Basic na cor Branca com cós azul escuro Basic For Man. Disponível em Cotton ou Microfibra, por unidade (R$ 16,90) ou em pacotes fechados de 3, 6 e 12 unidades.',
    highlights: [
      'Escolha o material: Cotton ou Microfibra',
      'Unidade R$ 16,90 ou Kits 3, 6 e 12',
      'Enviada em pacote fechado (sem caixa)',
      'Tamanhos: P, M, G, GG e Plus Size (sob encomenda)',
    ],
    colors: AVAILABLE_COLORS,
  },
  {
    id: 'kit-3-pacote-fechado',
    name: 'Kit 3 Cuecas',
    subtitle: 'Pacote fechado com 3 unidades — R$ 49,90 (Cotton ou Microfibra)',
    category: 'Pacotes Fechados',
    defaultMaterial: 'Cotton',
    allowMaterialSwitch: true,
    descriptionByMaterial: MATERIAL_DESCRIPTIONS,
    baseRetailUnitPrice: UNIT_BASE_PRICE,
    image: assetUrl('images/kit-3-pacote.jpg'),
    useColorImage: false,
    defaultColor: 'Preto',
    badge: 'Kit 3 • R$ 49,90',
    featuredPack: 3,
    description:
      'Kit com 3 cuecas Boxer Basic em pacote fechado (não acompanha caixa). Escolha o tecido Cotton ou Microfibra, a cor e o tamanho.',
    highlights: [
      'Kit 3 por R$ 49,90 (R$ 16,63 por unidade)',
      'Pacote fechado (sem caixa)',
      'Disponível em Cotton ou Microfibra',
      'Cores Branco, Preto e Azul Escuro • P ao GG + Plus Size',
    ],
    colors: AVAILABLE_COLORS,
  },
  {
    id: 'kit-6-pacote-fechado',
    name: 'Kit 6 Cuecas',
    subtitle: 'Pacote fechado com 6 unidades — R$ 89,90 (R$ 14,98 por cueca)',
    category: 'Pacotes Fechados',
    defaultMaterial: 'Microfibra',
    allowMaterialSwitch: true,
    descriptionByMaterial: MATERIAL_DESCRIPTIONS,
    baseRetailUnitPrice: UNIT_BASE_PRICE,
    image: assetUrl('images/kit-6-pacote.jpg'),
    useColorImage: false,
    defaultColor: 'Azul Escuro',
    badge: 'Kit 6 • R$ 89,90',
    featuredPack: 6,
    description:
      'Kit com 6 cuecas Boxer Basic em pacote fechado (não acompanha caixa). Escolha entre Cotton ou Microfibra nas cores Branco, Preto ou Azul Escuro.',
    highlights: [
      'Kit 6 por R$ 89,90 (economia de R$ 11,50)',
      'Pacote fechado (sem caixa)',
      'Disponível em Cotton ou Microfibra',
      'Cores Branco, Preto e Azul Escuro • P ao GG + Plus Size',
    ],
    colors: AVAILABLE_COLORS,
  },
  {
    id: 'kit-12-pacote-fechado',
    name: 'Kit 12 Cuecas',
    subtitle: 'Pacote fechado com 12 unidades — R$ 169,90 (R$ 14,16 por cueca)',
    category: 'Pacotes Fechados',
    defaultMaterial: 'Cotton',
    allowMaterialSwitch: true,
    descriptionByMaterial: MATERIAL_DESCRIPTIONS,
    baseRetailUnitPrice: UNIT_BASE_PRICE,
    image: assetUrl('images/kit-12-pacote.jpg'),
    useColorImage: false,
    defaultColor: 'Preto',
    badge: 'Kit 12 • R$ 169,90',
    featuredPack: 12,
    description:
      'Kit com 12 cuecas Boxer Basic em pacote fechado (não acompanha caixa). Ideal para compras no varejo ou atacado em Cotton ou Microfibra.',
    highlights: [
      'Kit 12 por R$ 169,90 (R$ 14,16 por unidade)',
      'Pacote fechado (sem caixa)',
      'Disponível em Cotton ou Microfibra',
      'Varejo e Atacado • P ao GG + Plus Size (sob encomenda)',
    ],
    colors: AVAILABLE_COLORS,
  },
]
