import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface CustomRequest extends Request {
    usuario?: any;
}

export const validarAuth = (req: CustomRequest, res: Response, next: NextFunction ) => {

    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            error: "Acceso denegado"
        });
    }

    try {

        const verificado = jwt.verify(
            token,
            process.env.JWT_SECRET || "secreto"
        );

        req.usuario = verificado;

        next();

    } catch (error) {

        return res.status(403).json({
            error: "Token inválido o expirado"
        });

    }

};