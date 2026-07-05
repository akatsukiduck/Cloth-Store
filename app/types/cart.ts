export type Product = {
  id: number,
  name: string,
  price: number,
  disc: string,
  image: string,
}
export type CartItems = Product & {
  quantity: number,
}