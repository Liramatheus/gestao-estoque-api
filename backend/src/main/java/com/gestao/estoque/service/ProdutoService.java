
package com.gestao.estoque.service;

import com.gestao.estoque.model.Produto;
import com.gestao.estoque.model.Categoria;
import com.gestao.estoque.repository.ProdutoRepository;
import com.gestao.estoque.repository.CategoriaRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ProdutoService {

    private final ProdutoRepository produtoRepository;
    private final CategoriaRepository categoriaRepository;

    public ProdutoService(
            ProdutoRepository produtoRepository,
            CategoriaRepository categoriaRepository) {
        this.produtoRepository = produtoRepository;
        this.categoriaRepository = categoriaRepository;
    }

    public List<Produto> listarTodos() {
        return produtoRepository.findAll();
    }

    public Produto buscarPorId(Long id) {
        return produtoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Produto não encontrado"
                ));
    }

    public Produto cadastrar(Produto produto) {
        verificarCodigoDuplicado(produto.getCodigo());

        Categoria categoria = buscarCategoria(produto.getCategoria().getId());
        produto.setCategoria(categoria);

        return produtoRepository.save(produto);
    }

    public Produto atualizar(Long id, Produto dadosAtualizados) {
        Produto produto = buscarPorId(id);

        verificarCodigoDuplicadoNaAtualizacao(
                dadosAtualizados.getCodigo(), id);

        Categoria categoria = buscarCategoria(
                dadosAtualizados.getCategoria().getId());

        produto.setCodigo(dadosAtualizados.getCodigo());
        produto.setNome(dadosAtualizados.getNome());
        produto.setPreco(dadosAtualizados.getPreco());
        produto.setQuantidadeEstoque(
                dadosAtualizados.getQuantidadeEstoque());
        produto.setCategoria(categoria);

        return produtoRepository.save(produto);
    }

    public void excluir(Long id) {
        Produto produto = buscarPorId(id);
        produtoRepository.delete(produto);
    }

    private Categoria buscarCategoria(Long id) {
        if (id == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A categoria é obrigatória"
            );
        }

        return categoriaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Categoria não encontrada"
                ));
    }

    private void verificarCodigoDuplicado(String codigo) {
        if (produtoRepository.existsByCodigo(codigo)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Já existe um produto cadastrado com esse código"
            );
        }
    }

    private void verificarCodigoDuplicadoNaAtualizacao(
            String codigo, Long id) {
        if (produtoRepository.existsByCodigoAndIdNot(codigo, id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Já existe outro produto cadastrado com esse código"
            );
        }
    }
}
