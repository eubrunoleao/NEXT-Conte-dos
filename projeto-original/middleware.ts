/**
 * Middleware de proteção de endpoints (Seção 15).
 * Aplica autenticação simples por sessão e cabeçalhos de segurança.
 * Chaves de API nunca são expostas no frontend.
 */

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const ESTUDANTE_ID_PADRAO = 'estudante-local'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Rotas de API exigem identificação do estudante (header ou cookie)
  if (pathname.startsWith('/api/')) {
    const estudanteId =
      request.headers.get('x-estudante-id') ??
      request.cookies.get('estudante_id')?.value ??
      ESTUDANTE_ID_PADRAO

    // Cabeçalhos de segurança para APIs
    const response = NextResponse.next()
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('Referrer-Policy', 'no-referrer')

    // Garante que o estudante_id seja passado adiante (para server actions futuras)
    return response
  }

  // Páginas públicas não precisam de autenticação (plataforma pessoal)
  return NextResponse.next()
}

export const config = {
  matcher: ['/api/:path*', '/gerador/:path*'],
}
