export type SaleMode = 'varejo' | 'atacado'

export type PackSize = 1 | 3 | 6 | 12

export type MaterialType = 'Cotton' | 'Microfibra'

export type ProductCategory = 'Todos' | 'Cotton' | 'Microfibra' | 'Pacotes Fechados'

export type ColorName = 'Branco' | 'Preto' | 'Azul Escuro'

export type SizeOption = 'P' | 'M' | 'G' | 'GG' | 'Plus Size (sob encomenda)'

export type PaymentPreference = 'PIX' | 'Cartão' | 'A combinar no WhatsApp'

export interface ColorOption {
  name: ColorName
  hex: string
  image: string
}

export interface Product {
  id: string
  name: string
  subtitle: string
  category: Exclude<ProductCategory, 'Todos'>
  defaultMaterial: MaterialType
  allowMaterialSwitch: boolean
  descriptionByMaterial: Record<MaterialType, string>
  baseRetailUnitPrice: number
  image: string
  useColorImage?: boolean
  defaultColor?: ColorName
  badge?: string
  featuredPack: PackSize
  description: string
  highlights: string[]
  colors: ColorOption[]
}

export interface CartItem {
  cartKey: string
  productId: string
  productName: string
  productImage: string
  material: MaterialType
  packSize: PackSize
  saleMode: SaleMode
  size: SizeOption
  color: ColorName
  quantity: number
  packPrice: number
  unitPrice: number
  customSummary?: string
}
