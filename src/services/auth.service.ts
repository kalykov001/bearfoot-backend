import { pool } from "../plugins/pg";
import bcrypt from "bcryptjs";
import { apiErrors } from "../utils/apiError";
import { generateToken } from "../utils/generateToken";
import jwt from "jsonwebtoken";
export const registerService = async (
  email: string,
  password: string,
  name: string,
  avatar: string,
) => {
  const hashedPassword = await bcrypt.hash(password, 8);

  const response = await pool.query(
    `
    insert into users
    (email, password, name, avatar)
    values ($1, $2, $3, $4)
    returning email, name, avatar, id
    `,
    [email, hashedPassword, name, avatar],
  );
  return response.rows[0];
};

export const loginService = async (
  email: string,
  password: string,
) => {
  const response = await pool.query(
    `
    select * from users
    where email=$1
    `,
    [email],
  );

  if (!response.rows[0]) throw apiErrors.unAuthorized("Email not registered");

  const isValid = await bcrypt.compare(password, response.rows[0].password);

  if (!isValid) throw apiErrors.badRequest("Wrong password");

  const tokens = generateToken({
    email,
    id: response.rows[0].id,
    avatar: response.rows[0].avatar,
    role: response.rows[0].role,
    name: response.rows[0].name,
  });

  await pool.query(
    `
    update users
    set refresh_token = $1
    where id = $2
    `,
    [tokens.refreshToken, response.rows[0].id],
  );

  return {
    user: {
      email,
      role: response.rows[0].role,
      name: response.rows[0].name,
      avatar: response.rows[0].avatar,
      id: response.rows[0].id,
    },
    ...tokens,
  };
};

export const refreshService = async (refreshToken: string) => {
  if (!refreshToken) throw apiErrors.unAuthorized("Token expired");

  let decoded: any;

  try {
    decoded = jwt.verify(refreshToken, "refresh-14");
  } catch (error) {
    throw apiErrors.unAuthorized("Invalid Token");
  }

  const response = await pool.query(
    `
    select * from  users
    where id = $1

    `,
    [decoded.id],
  );

  if (!response.rows[0] || response.rows[0].refresh_token !== refreshToken)
    throw apiErrors.unAuthorized("Unauthorized");

  const tokens = generateToken({
    email: response.rows[0].email,
    id: response.rows[0].id,
    avatar: response.rows[0].avatar,
    role: response.rows[0].role,
    name: response.rows[0].name,
  });
  await pool.query(
    `
   update users
   set refresh_token=$1
   where id =$2
   `,
    [tokens.refreshToken, response.rows[0].id],
  );
  return tokens;
};
export const logOutService = async (refreshToken: string) => {
  const response = await pool.query(
    `
    update users
    set refresh_token = NULL
    where refresh_token = $1
    returning email
    `,
    [refreshToken],
  );
  return response.rows[0];
};
export const profileService = async (id: number) => {
  const response = await pool.query(``, []);
  return response.rows[0];
};
