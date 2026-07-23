import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";


export const obtenerProductos = async (req: Request, res: Response) => {

    try {

        const productos = await prisma.productos.findMany({
            select: {
                id: true,
                nombre: true,
                categoria: true,
                mime_type: true
            }
        });

        return res.status(200).json(productos);

    } catch (error) {

        return res.status(500).json({
            error: "Error al obtener los productos"
        });

    }

};

export const registrarProducto = async (req: Request, res: Response) => {

    const { nombre, categoria } = req.body;
    const archivo = req.file;

    if (!archivo) {

        return res.status(400).json({
            error: "Debe seleccionar una imagen"
        });

    }

    try {

        const nuevoProducto = await prisma.productos.create({
            data: {
                nombre,
                categoria,
                mime_type: archivo.mimetype,
                foto: Buffer.from(archivo.buffer)
            }
        });

        return res.status(201).json(nuevoProducto);

    } catch (error) {

        return res.status(500).json({
            error: "Error al registrar el producto"
        });

    }

};

export const obtenerProductoFoto = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        const producto = await prisma.productos.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!producto || !producto.foto) {

            return res.status(404).json({
                error: "Imagen no encontrada"
            });

        }

        res.setHeader(
            "Content-Type",
            producto.mime_type || "application/octet-stream"
        );

        return res.status(200).send(producto.foto);

    } catch (error) {

        return res.status(500).json({
            error: "Error al obtener la imagen"
        });

    }

};


export const actualizarProducto = async (req: Request, res: Response) => {

    const { id } = req.params;
    const { nombre, categoria } = req.body;
    const archivo = req.file;

    try {

        const producto = await prisma.productos.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!producto) {

            return res.status(404).json({
                error: "Producto no encontrado"
            });

        }

        const actualizado = await prisma.productos.update({

            where: {
                id: Number(id)
            },

            data: {

                nombre,

                categoria,

                mime_type: archivo
                    ? archivo.mimetype
                    : producto.mime_type,

                foto: archivo
                    ? Buffer.from(archivo.buffer)
                    : producto.foto

            }

        });

        return res.status(200).json(actualizado);

    } catch (error) {

        return res.status(500).json({
            error: "Error al actualizar el producto"
        });

    }

};


export const eliminarProducto = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {

        const producto = await prisma.productos.findUnique({

            where: {
                id: Number(id)
            }

        });

        if (!producto) {

            return res.status(404).json({
                error: "Producto no encontrado"
            });

        }

        await prisma.productos.delete({

            where: {
                id: Number(id)
            }

        });

        return res.status(200).json({
            mensaje: "Producto eliminado correctamente"
        });

    } catch (error) {

        return res.status(500).json({
            error: "Error al eliminar el producto"
        });

    }

};