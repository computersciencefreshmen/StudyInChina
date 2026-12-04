const KEY = 'studycn:offline-programs:v1'
const COPY = {
  en: ['Offline programs', 'These copies show public information as last checked on the dates below. Reconnect to confirm whether you can apply.', 'Open online favorites', 'No offline copies on this device.', 'Last checked', 'Review due', 'Review date passed', 'View current program', 'Remove offline copy', 'Storage is unavailable on this device.'],
  zh: ['离线收藏', '以下是按标注日期核验的公开信息。请联网确认当前的申请状态。', '打开在线收藏', '当前设备没有离线副本。', '最近核验', '计划复核', '已过复核日期', '查看最新项目', '移除离线副本', '当前设备存储不可用。'],
  ru: ['Программы офлайн', 'Дата показывает, когда были проверены эти сведения. Подключитесь к интернету, чтобы уточнить статус приёма.', 'Открыть избранное онлайн', 'На устройстве нет офлайн-копий.', 'Последняя проверка', 'Следующая проверка', 'Срок проверки истёк', 'Открыть программу онлайн', 'Удалить офлайн-копию', 'Хранилище устройства недоступно.'],
  de: ['Offline-Programme', 'Diese Kopien zeigen öffentlich verfügbare Informationen zum angegebenen Prüfdatum. Prüfe den Bewerbungsstatus online.', 'Favoriten online öffnen', 'Auf diesem Gerät sind keine Kopien gespeichert.', 'Zuletzt geprüft', 'Nächste Prüfung', 'Prüftermin überschritten', 'Aktuellen Studiengang öffnen', 'Offline-Kopie entfernen', 'Der Gerätespeicher ist nicht verfügbar.'],
  fr: ['Programmes hors connexion', 'Les copies présentent les informations publiques vérifiées à la date indiquée. Reconnectez-vous pour vérifier si vous pouvez candidater.', 'Ouvrir les favoris en ligne', 'Cet appareil ne contient aucune copie.', 'Dernière vérification', 'Prochaine vérification', 'Date de vérification dépassée', 'Voir le programme actuel', 'Supprimer la copie', 'Le stockage est indisponible.'],
  es: ['Programas sin conexión', 'Estas copias muestran información pública verificada en la fecha indicada. Conéctate para confirmar si puedes solicitar plaza.', 'Abrir favoritos en línea', 'No hay copias en este dispositivo.', 'Última verificación', 'Próxima verificación', 'Fecha de revisión vencida', 'Ver el programa actual', 'Eliminar copia', 'El almacenamiento no está disponible.'],
}

const url = new URL(location.href)
const preferred = url.searchParams.get('lang') || url.pathname.split('/')[1]
const locale = Object.hasOwn(COPY, preferred) ? preferred : 'en'
const [title, description, online, empty, checked, review, expired, live, remove, unavailable] = COPY[locale]

document.documentElement.lang = locale
document.title = `${title} · Study in China Atlas`
document.getElementById('title').textContent = title
document.getElementById('description').textContent = description
const onlineLink = document.getElementById('online')
onlineLink.href = `/${locale}/favorites`
onlineLink.textContent = online

function isDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/u.test(value) && Number.isFinite(Date.parse(value))
}

function isProgram(value) {
  return value && typeof value.id === 'string' && typeof value.name === 'string' && typeof value.university === 'string'
    && typeof value.slug === 'string' && /^[a-z0-9-]+$/u.test(value.slug) && isDate(value.checkedOn) && isDate(value.reviewAfter)
}

function render() {
  const list = document.getElementById('programs')
  const status = document.getElementById('status')
  list.replaceChildren()
  let programs
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || '[]')
    programs = Array.isArray(value) ? value.filter(isProgram) : []
  } catch {
    status.textContent = unavailable
    return
  }
  status.textContent = programs.length ? '' : empty
  const today = new Date(Date.now() + 8 * 3_600_000).toISOString().slice(0, 10)
  const formatter = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' })

  function datedLine(label, date) {
    const line = document.createElement('p')
    const stamp = document.createElement('time')
    stamp.dateTime = date
    stamp.textContent = formatter.format(new Date(date))
    line.append(`${label} · `, stamp)
    return line
  }

  for (const program of programs) {
    const item = document.createElement('li')
    const heading = document.createElement('h2')
    heading.textContent = program.name
    const university = document.createElement('p')
    university.textContent = program.university
    const summary = document.createElement('p')
    if (typeof program.summary === 'string') summary.textContent = program.summary
    const actions = document.createElement('div')
    actions.className = 'actions'
    if (navigator.onLine) {
      const link = document.createElement('a')
      link.className = 'link'
      link.href = `/${locale}/programs/${program.slug}`
      link.textContent = live
      actions.append(link)
    }
    const discard = document.createElement('button')
    discard.type = 'button'
    discard.textContent = remove
    discard.addEventListener('click', () => {
      try {
        const current = JSON.parse(localStorage.getItem(KEY) || '[]')
        if (Array.isArray(current)) localStorage.setItem(KEY, JSON.stringify(current.filter(row => row?.id !== program.id)))
        render()
      } catch {
        status.textContent = unavailable
      }
    })
    actions.append(discard)
    item.append(heading, university)
    if (summary.textContent) item.append(summary)
    item.append(datedLine(checked, program.checkedOn), datedLine(program.reviewAfter < today ? expired : review, program.reviewAfter), actions)
    list.append(item)
  }
}

window.addEventListener('online', render)
window.addEventListener('offline', render)
window.addEventListener('storage', (event) => { if (event.key === KEY || event.key === null) render() })
render()
