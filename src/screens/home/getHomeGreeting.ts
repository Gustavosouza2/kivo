export function getHomeGreeting(date = new Date()) {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) {
    return 'Bom dia';
  }

  if (hour >= 12 && hour < 19) {
    return 'Boa tarde';
  }

  if (hour >= 19) {
    return 'Boa noite';
  }

  return 'Boa madrugada';
}
