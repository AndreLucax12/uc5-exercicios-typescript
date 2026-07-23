import './index.css';

console.log(
  '👋 This message is being logged by "renderer.ts", included via Vite',
);

// Declara a tipagem do objeto personalizado exposto no Preload
declare global {
 interface Window {
 api: {
 buscarStatusBanco: () => Promise<{ status: string; mensagem: string;
timestamp: string }>;
 };
 }
}
3
const botao = document.getElementById('btn-verificar') as HTMLButtonElement;
const resultado = document.getElementById('resultado') as
HTMLParagraphElement;
botao.addEventListener('click', async () => {
 resultado.textContent = 'Consultando banco de dados na nuvem...';

 try {
 // Chama a API exposta de forma assíncrona
 const resposta = await window.api.buscarStatusBanco();
 resultado.innerHTML = `Status: <span style="color: green">$
{resposta.mensagem}</span><br>Hora da consulta: ${resposta.timestamp}`;
 } catch (erro) {
 resultado.textContent = 'Erro ao se comunicar com o processo principal.';
 console.error(erro);
 }
});
