package com.krakedev.productos_jwt.services;

import java.util.List;
import java.util.Optional;

import org.mindrot.jbcrypt.BCrypt;
import org.springframework.stereotype.Service;

import com.krakedev.productos_jwt.entidades.Usuario;
import com.krakedev.productos_jwt.repositories.UsuarioRepository;

@Service
public class UsuarioService {

	private final UsuarioRepository repository;

	public UsuarioService(UsuarioRepository repository) {
		this.repository = repository;
	}

	public Usuario guardar(Usuario usuario) {

		String contrasenaEncriptada = BCrypt.hashpw(usuario.getPassword(), BCrypt.gensalt());

		usuario.setPassword(contrasenaEncriptada);

		return repository.save(usuario);
	}

	public List<Usuario> listar() {
		return repository.findAll();
	}

	public Usuario buscar(Long id) {

		Optional<Usuario> resultado = repository.findById(id);

		return resultado.orElse(null);
	}

	public Usuario buscarPorUsername(String username) {

		Optional<Usuario> resultado = repository.findByUsername(username);

		return resultado.orElse(null);
	}

	public boolean autenticar(String username, String password) {

		Optional<Usuario> usuarioOpt = repository.findByUsername(username);

		if (usuarioOpt.isPresent()) {

			Usuario usuario = usuarioOpt.get();

			if (BCrypt.checkpw(password, usuario.getPassword())) {
				return true;
			}
		}

		return false;
	}

	public boolean eliminar(Long id) {

		Usuario usuario = buscar(id);

		if (usuario == null) {
			return false;
		}

		repository.deleteById(id);
		return true;
	}
}