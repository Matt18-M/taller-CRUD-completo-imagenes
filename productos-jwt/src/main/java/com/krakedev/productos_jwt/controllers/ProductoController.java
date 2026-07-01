package com.krakedev.productos_jwt.controllers;

import java.util.List;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.krakedev.productos_jwt.entidades.Producto;
import com.krakedev.productos_jwt.repositories.ProductoRepository;

@RestController
@RequestMapping("/auth/productos")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductoController {

	private final ProductoRepository productoRepository;

	public ProductoController(ProductoRepository productoRepository) {
		this.productoRepository = productoRepository;
	}

	@PostMapping("/registrar")
	public ResponseEntity<?> registrarProducto(
			@RequestParam("file") MultipartFile file,
			@RequestParam("nombre") String nombre,
			@RequestParam("categoria") String categoria) {

		try {
			Producto producto = new Producto();

			producto.setNombre(nombre);
			producto.setCategoria(categoria);
			producto.setMimeType(file.getContentType());
			producto.setFoto(file.getBytes());

			productoRepository.save(producto);

			return ResponseEntity.status(HttpStatus.CREATED).body("Producto registrado con Éxito");

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error al procesar el archivo " + e.getMessage());
		}
	}

	@GetMapping
	public ResponseEntity<?> listarProductos() {
		List<Producto> lista = productoRepository.findAll();

		for (Producto p : lista) {
			p.setFoto(null);
		}

		return ResponseEntity.ok(lista);
	}

	@GetMapping("/{id}/foto")
	public ResponseEntity<byte[]> obtenerFoto(@PathVariable Integer id) {

		Producto producto = productoRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Producto no encontrado"));

		String mimeType = producto.getMimeType();

		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.parseMediaType(mimeType));

		return new ResponseEntity<>(producto.getFoto(), headers, HttpStatus.OK);
	}

	@PutMapping("/{id}")
	public ResponseEntity<?> actualizarProducto(
			@PathVariable Integer id,
			@RequestParam("nombre") String nombre,
			@RequestParam("categoria") String categoria,
			@RequestParam(value = "file", required = false) MultipartFile file) {

		try {
			Producto producto = productoRepository.findById(id).orElse(null);

			if (producto == null) {
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Producto no encontrado");
			}

			producto.setNombre(nombre);
			producto.setCategoria(categoria);

			if (file != null && !file.isEmpty()) {
				producto.setMimeType(file.getContentType());
				producto.setFoto(file.getBytes());
			}

			productoRepository.save(producto);

			return ResponseEntity.ok("Producto actualizado con Éxito");

		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
					.body("Error al actualizar el producto " + e.getMessage());
		}
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<?> eliminarProducto(@PathVariable Integer id) {

		Producto producto = productoRepository.findById(id).orElse(null);

		if (producto == null) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Producto no encontrado");
		}

		productoRepository.deleteById(id);

		return ResponseEntity.ok("Producto eliminado con Éxito");
	}
}