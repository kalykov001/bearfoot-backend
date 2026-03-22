import { pool } from "../plugins/pg";

interface IBody {
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
}
interface IQuery {
  page?: number;
  limit?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  category?: string;
}
export const postProductService = async ({
  title,
  price,
  category,
  description,
  image,
}: IBody) => {
  const res = await pool.query(
    `
    insert into products 
    (title, price, category , description , image)
    values($1, $2, $3 , $4, $5 )
    returning *
    `,
    [title, price, category, description, image],
  );

  return res.rows[0];
};
export const getProductsService = async (query: IQuery) => {
  const page = query.page || 1;
  const limit = query.limit || 10;
  const offset = (page - 1) * limit;

  const values: any[] = [];
  const conditions: string[] = [];

  if (query.search) {
    values.push(`%${query.search}%`);
    conditions.push(`title ilike $${values.length}`);
  }
  if (query.category) {
    values.push(`%${query.category}%`);
    conditions.push(`title ilike $${values.length}`);
  }
  if (query.minPrice) {
    values.push(query.minPrice);
    conditions.push(`price >= $${values.length}`);
  }
  if (query.maxPrice) {
    values.push(query.maxPrice);
    conditions.push(`price <= $${values.length}`);
  }

  let whereTemplate = "";
  if (conditions.length > 0) {
    whereTemplate = `where ${conditions.join(" and ")}`;
  }
  const response = await pool.query(
    `
  select * from products 
  ${whereTemplate}
  limit ${limit}
  offset ${offset}
  
  `,
    values,
  );
  return response.rows;
};
export const getOneProductService = async (id: number) => {
  const res = await pool.query(
    `
    select * from products
    where id = $1
    
    `,
    [id],
  );
  return res.rows[0];
};
export const deleteProductService = async (id: number) => {
  const res = await pool.query(
    `
    delete from products
    where id =$1
    returning *
    `,
    [id],
  );
  return res.rows[0];
};
export const updateProductService = async (
  newBody: Partial<IBody>,
  id: number,
) => {
  const res = await pool.query(
    `
    update products
    set title=$1, price=$2, image=$3
    where id = $4
    returning *
    `,
    [newBody.title, newBody.price, newBody.image, id],
  );
  return res.rows[0];
};
