type LocaleCode = 'en' | 'tr' | 'ru' | 'ar' | 'fa';

export function useClockDigits(locale: LocaleCode) {

  const time = ref(new Date());
  const digits = ref('');

  const formatDigits = (d: Date): string =>
    `${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}`;

  const tick = () => {
    time.value = new Date();
    digits.value = formatDigits(time.value);
  };

  let timer: ReturnType<typeof setInterval> | undefined;
  let kickoff: ReturnType<typeof setTimeout> | undefined;

  onMounted(() => {
    tick();

    const now = new Date();
    const msToNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    kickoff = setTimeout(() => {
      tick();
      timer = setInterval(tick, 60_000);
    }, msToNextMinute);
  });

  onBeforeUnmount(() => {
    if (timer) clearInterval(timer);
    if (kickoff) clearTimeout(kickoff);
  });

  /** Locale-aware full date, e.g. "Nov 12, 2025" / "۱۲ نوامبر ۲۰۲۵" */
  const dateLabel: ComputedRef<string> = computed(() =>
    new Intl.DateTimeFormat(locale as LocaleCode, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(time.value),
  );

  /** Optional: locale-aware time, e.g. "12:00" / "۱۲:۰۰" */
  const timeLabel: ComputedRef<string> = computed(() =>
    new Intl.DateTimeFormat(locale as LocaleCode, {
      hour: '2-digit',
      minute: '2-digit',
    }).format(time.value),
  );

  return { digits, time, dateLabel, timeLabel };
}