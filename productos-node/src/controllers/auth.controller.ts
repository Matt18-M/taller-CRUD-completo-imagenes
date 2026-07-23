import { type Request, type Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../database/prisma.js";
import { type CustomRequest } from "../middlewares/auth.middleware.js";


export const login = async (req: Request, res: Response) => {

    const { username, password } = req.body;

    try {

        const usuario = await prisma.usuarios.findFirst({
            where: {
                username
            }
        });

        if (!usuario) {
            return res.status(401).json({
                error: "Usuario o contraseña incorrectos"
            });
        }

        const passwordCorrecto = await bcrypt.compare(
            password,
            usuario.password
        );

        if (!passwordCorrecto) {
            return res.status(401).json({
                error: "Usuario o contraseña incorrectos"
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id.toString(),
                username: usuario.username,
                rol: usuario.rol
            },
            process.env.JWT_SECRET || "secreto",
            {
                expiresIn: "2h"
            }
        );

        return res.status(200).json({
            token
        });

    } catch (error) {

        return res.status(500).json({
            error: "Error interno del servidor"
        });

    }

};

export const registrar = async (req: Request, res: Response) => {

    const { username, password, rol } = req.body;

    try {

        const existe = await prisma.usuarios.findFirst({
            where: {
                username
            }
        });

        if (existe) {
            return res.status(400).json({
                error: "El usuario ya existe"
            });
        }

        const passwordEncriptada = await bcrypt.hash(password, 10);

        const nuevoUsuario = await prisma.usuarios.create({
            data: {
                username,
                password: passwordEncriptada,
                rol
            }
        });

        return res.status(201).json({
            mensaje: "Usuario registrado correctamente",
            usuario: {
                id: nuevoUsuario.id.toString(),
                username: nuevoUsuario.username,
                rol: nuevoUsuario.rol
            }
        });

    } catch (error) {

        return res.status(500).json({
            error: "Error al registrar usuario"
        });

    }

};

export const perfil = async (req: CustomRequest, res: Response) => {

    try {

        const id = BigInt(req.usuario.id);

        const usuario = await prisma.usuarios.findUnique({
            where: {
                id
            },
            select: {
                id: true,
                username: true,
                rol: true
            }
        });

        if (!usuario) {
            return res.status(404).json({
                error: "Usuario no encontrado"
            });
        }

        return res.status(200).json(usuario);

    } catch (error) {

        return res.status(500).json({
            error: "Error al obtener el perfil"
        });

    }

};

export const logout = async (req: Request, res: Response) => {

    return res.status(200).json({
        mensaje: "Sesión cerrada correctamente"
    });

};