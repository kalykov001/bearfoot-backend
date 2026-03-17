import jwt from "jsonwebtoken";
interface IPayload {
  email: string;
  id: number;
  role: string;
  name: string;
  avatar: string;
}

const access_key = "access-14";
const refresh_key = "refresh-14";

export const generateToken = (payload: IPayload) => {
  const accessToken = jwt.sign(payload, access_key, { expiresIn: "15m" });
  const refreshToken = jwt.sign(payload, refresh_key, { expiresIn: "7d" });

  return {
    accessToken,
    refreshToken,
  };
};
