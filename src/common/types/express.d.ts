// เสริม Type ของ Request object ใน Express
declare namespace Express {
  interface Request {
    userId?: string;
  }
}
