package com.krakedev.productos_jwt.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.krakedev.productos_jwt.entidades.Producto;

public interface ProductoRepository extends JpaRepository<Producto, Integer> {

}