export const getProductParams=(
    {
        page=1,
        limit=3,
        sortBy='price',
        ascending=true,
        minPrice,
        maxPrice,
    }={}
)=>{
    return {
        page,
        limit,
        sortBy,
        ascending,
        minPrice,
        maxPrice
    }
}