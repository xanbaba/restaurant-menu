type ProductType = {name: string, description: string, price: string, image: string}

type ProductProps = {
  product: ProductType;
};


export const Product = ({product} : ProductProps) => {
    return (
        <>
            <p>{product.name}</p>
        </>
    )
}