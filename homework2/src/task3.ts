type MonthType =
  | 'січень'
  | 'лютий'
  | 'березень'
  | 'квітень'
  | 'травень'
  | 'червень'
  | 'липень'
  | 'серпень'
  | 'вересень'
  | 'жовтень'
  | 'листопад'
  | 'грудень';
function getSeasonByNumOrMonth(param: number | MonthType): number | string {
  if (typeof param === 'number') {
    switch (param) {
      case 1: return 'зима';
      case 2: return 'весна';
      case 3: return 'літо';
      case 4: return 'осінь';
      default: throw new Error('Невірний номер пори року!');
    }
  } else {
    switch (param) {
      case 'грудень':
      case 'січень':
      case 'лютий':
        return 'зима';
      case 'березень':
      case 'квітень':
      case 'травень':
        return 'весна';
      case 'червень':
      case 'липень':
      case 'серпень':
        return 'літо';
      case 'вересень':
      case 'жовтень':
      case 'листопад':
        return 'осінь';
      default:
        throw new Error('Невірна назва місяця!');
    }
  }

}

document.write(`Якщо ввели 3: ${getSeasonByNumOrMonth(3)}<br>`);
document.write(`Якщо ввели 'березень': ${getSeasonByNumOrMonth('березень')}`);