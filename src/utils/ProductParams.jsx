export const getProductParams=(
    {
        page=1,
        limit=3,
        sortBy='price',
        ascending=true,
        minPrice =0,
        maxPrice,
        search
    }={}
)=>{
    return {
        page,
        limit,
        sortBy,
        ascending,
        minPrice,
        maxPrice,
        search
    }
}