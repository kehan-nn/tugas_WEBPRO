// Isi (payload) JWT: sub = id user, sesuai konvensi standar JWT
export interface JwtPayload {
  sub: number;
  email: string;
}
