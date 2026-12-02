/** 135 → "2h 15min"; 45 → "45min". */
export function formatarDuracao(minutos: number): string {
  if (minutos < 60) return `${minutos}min`;
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return resto === 0 ? `${horas}h` : `${horas}h ${resto}min`;
}

/** Junta metadados com um ponto central, do jeito que a ficha técnica lê. */
export function juntar(...pedacos: Array<string | number | null | undefined>): string {
  return pedacos.filter((pedaco) => pedaco !== null && pedaco !== undefined && pedaco !== '').join(' · ');
}
