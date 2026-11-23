/** ID gerado no aparelho: identifica a caminhada nas telas de histórico e detalhe. */
export function generateId(): string {
  const rand = () => Math.random().toString(36).slice(2, 10);
  return `${Date.now().toString(36)}-${rand()}${rand()}`;
}
