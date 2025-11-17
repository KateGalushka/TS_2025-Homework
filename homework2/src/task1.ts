let month = parseInt(prompt('Введіть перший місяць якоїсь пори року (3,6,9,12):') || '');

type firstMonthOfSeason = 3 | 6 | 9 | 12;
type Season =  'spring' | 'summer' | 'autumn' | 'winter';
function getSeason(month: firstMonthOfSeason): Season {
  let res: Season;
  switch (month) {
    case 3:
      res = 'spring';
      break;
    case 6:
      res = 'summer';
      break;
    case 9:
      res = 'autumn';
      break;
    case 12:
      res = 'winter';
      break;
    default:
      const _exCheck: never = month;
      throw new Error('Ви ввели неправильний номер місяця!')
  }
  return res;
}

try {
  document.write('Пора року: ' + getSeason(month as firstMonthOfSeason));
} catch (error) {
  if (error instanceof Error) {
    document.write(error.message);
  }
}