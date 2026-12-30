import './globals.css';
import Link from 'next/link';
export const metadata = { title: 'Prancheta: análise de futebol', description: 'Tabelas, forma, desempenho em casa e fora e gols esperados.' };
export const viewport = { width: 'device-width', initialScale: 1 };
export default function Layout({ children }) {
  return (<html lang="pt-BR"><body>
    <header><Link href="/" className="marca">Pranche<b>ta</b></Link><nav><Link href="/#planos">Planos</Link><Link href="/entrar">Entrar</Link></nav></header>
    <main>{children}</main>
    <footer>Conteúdo informativo sobre futebol. Não é indicação de aposta. <Link href="/termos">Termos e privacidade</Link></footer>
  </body></html>);
}
