const seasonalPhotos = new Set([]);
const editorialBoards = new Set(["spring", "summer", "autumn", "winter"]);
const seasonalCatalog = {
 spring: [
  ['Trench Season','Outerwear: Cream trench','Bottom: Slate jeans','Shoes: Black flats'],
  ['Blue & Pleats','Top: Pale blue shirt','Bottom: White pleated skirt','Shoes: Black flats'],
  ['City Utility','Outerwear: Olive utility jacket','Bottom: Cream trousers','Shoes: White trainers'],
  ['Grey & Indigo','Top: Grey cardigan','Bottom: Dark jeans','Shoes: Black flats'],
  ['Denim Over Midi','Outerwear: Denim jacket','Bottom: Black midi skirt','Shoes: Black flats'],
  ['Stripes & Sand','Outerwear: Tan blazer','Top: Striped tee','Bottom: White jeans'],
  ['Trench & Navy','Outerwear: Khaki trench','Bottom: Navy trousers','Shoes: Dark loafers'],
  ['Blue & Ivory','Top: Relaxed blue shirt','Bottom: Ivory trousers','Shoes: White trainers'],
  ['Olive Utility','Outerwear: Olive utility jacket','Bottom: Wide jeans','Shoes: White trainers'],
  ['Navy Knit','Top: Navy cardigan','Bottom: Charcoal trousers','Shoes: Dark loafers'],
  ['Denim Pairing','Top: Denim shirt','Bottom: Wide jeans','Shoes: White trainers'],
  ['Striped Tailoring','Outerwear: Tan blazer','Top: Striped knit','Bottom: Cream trousers']
 ],
 summer: [
  ['Black & Linen','Top: Black tank','Bottom: Ivory linen trousers','Shoes: Flat sandals'],
  ['Blue Poplin','Dress: Blue poplin midi dress','Shoes: Flat sandals','Accessory: Summer bag'],
  ['Bermuda Stripes','Top: Striped top','Bottom: White Bermuda shorts','Shoes: Flat sandals'],
  ['Rust After Dark','Dress: Rust slip dress','Shoes: Flat sandals','Accessory: Evening bag'],
  ['Long Shorts','Top: White shirt','Bottom: Loose denim shorts','Shoes: White trainers'],
  ['Butter Linen','Top: Pale yellow linen top','Bottom: Pale yellow linen trousers','Shoes: Flat sandals'],
  ['Sand & Linen','Top: Open white linen shirt','Bottom: Sand trousers','Shoes: Leather sandals'],
  ['Navy Polo','Top: Navy polo','Bottom: Cream shorts','Shoes: White trainers'],
  ['Camp Collar','Top: Striped camp-collar shirt','Bottom: Dark shorts','Shoes: Leather sandals'],
  ['Tonal Brown','Top: Brown linen shirt','Bottom: Brown linen trousers','Shoes: Leather sandals'],
  ['Blue Bermuda','Top: Pale blue shirt','Bottom: Denim Bermuda shorts','Shoes: White trainers'],
  ['Olive & Off-White','Top: Olive cotton tee','Bottom: Off-white linen trousers','Shoes: Leather sandals']
 ],
 autumn: [
  ['Chocolate Suede','Outerwear: Chocolate suede blazer','Bottom: Relaxed denim','Shoes: Dark boots'],
  ['Burgundy & Grey','Top: Burgundy knit','Bottom: Grey skirt','Shoes: Dark boots'],
  ['Tan & Black','Outerwear: Tan trench','Bottom: Black trousers','Shoes: Dark loafers'],
  ['Charcoal Pinstripe','Outerwear: Charcoal pinstripe blazer','Bottom: Pinstripe trousers','Shoes: Dark loafers'],
  ['Bomber & Ivory','Outerwear: Olive bomber','Bottom: Ivory skirt','Shoes: Dark boots'],
  ['Caramel Corduroy','Top: Caramel sweater','Bottom: Brown corduroy','Shoes: Dark boots'],
  ['Suede & Indigo','Outerwear: Brown suede jacket','Bottom: Indigo jeans','Shoes: Dark boots'],
  ['Burgundy Polo','Top: Burgundy knitted polo','Bottom: Grey trousers','Shoes: Dark loafers'],
  ['Olive Over Black','Outerwear: Olive trench','Bottom: Black trousers','Shoes: Dark boots'],
  ['Relaxed Wool','Outerwear: Charcoal wool blazer','Bottom: Charcoal wool trousers','Shoes: Dark loafers'],
  ['Bomber & Stone','Outerwear: Black bomber','Bottom: Stone chinos','Shoes: White trainers'],
  ['Oat & Cord','Top: Oatmeal knit','Bottom: Brown corduroy','Shoes: Dark boots']
 ],
 winter: [
  ['Navy & Silver','Outerwear: Navy puffer','Bottom: Silver-grey trousers','Shoes: Dark boots'],
  ['Camel Over Black','Outerwear: Long camel coat','Top: Black knit','Bottom: Wide wool trousers'],
  ['Cream Shearling','Outerwear: Cream shearling','Bottom: Deep indigo jeans','Shoes: Dark boots'],
  ['Espresso Pleats','Top: Espresso knit','Bottom: Pleated midi skirt','Shoes: Dark boots'],
  ['Cobalt Accent','Outerwear: Navy coat','Bottom: Ivory trousers','Accessory: Cobalt scarf'],
  ['A Touch of Red','Outerwear: Charcoal tailored coat','Bottom: Dark trousers','Accessory: Red gloves'],
  ['Cold Weather Cargo','Outerwear: Black puffer','Bottom: Grey cargo pants','Shoes: Dark boots'],
  ['City Overcoat','Outerwear: Camel overcoat','Bottom: Black trousers','Shoes: Dark boots'],
  ['Shearling & Denim','Outerwear: Shearling jacket','Bottom: Indigo jeans','Shoes: Dark boots'],
  ['Espresso Knit','Top: Espresso knit','Bottom: Grey trousers','Shoes: Dark loafers'],
  ['Navy & Cobalt','Outerwear: Navy overcoat','Bottom: Charcoal trousers','Accessory: Cobalt scarf'],
  ['Charcoal & Burgundy','Outerwear: Charcoal wool coat','Top: Burgundy knit','Bottom: Dark trousers']
 ]
};
