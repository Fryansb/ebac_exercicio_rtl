import { fireEvent, render, screen } from '@testing-library/react';
import Post from '.';
import PostComment from '.';

describe('Teste para o componente PostComment', () => {
    it('Deve renderizar o componente corretamente', () => {
        render(<PostComment/>);
        expect(screen.getByText('Comentar')).toBeInTheDocument();
    });

    it('Deve inserir dois comentários', () => {
        render(<PostComment />);

        const textarea = screen.getByTestId('comment-textarea');
        const submitButton = screen.getByTestId('submit-button');

        // Primeiro comentário
        fireEvent.change(textarea, { target: { value: 'Primeiro comentário de teste' } });
        fireEvent.click(submitButton);

        // Segundo comentário
        fireEvent.change(textarea, { target: { value: 'Segundo comentário de teste' } });
        fireEvent.click(submitButton);

        // Verificar se os dois comentários foram adicionados
        expect(screen.getByTestId('comment-0')).toBeInTheDocument();
        expect(screen.getByTestId('comment-1')).toBeInTheDocument();
        expect(screen.getByText('Primeiro comentário de teste')).toBeInTheDocument();
        expect(screen.getByText('Segundo comentário de teste')).toBeInTheDocument();
    });
});