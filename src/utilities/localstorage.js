const KEY = 'installedApps'

export function getInstalledApps() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch (e) {
    console.error('getInstalledApps error:', e)
    return []
  }
}

export function saveInstalledApps(arr) {
  try {
    localStorage.setItem(KEY, JSON.stringify(arr))
    window.dispatchEvent(
      new CustomEvent('installedAppsChanged', { detail: arr })
    )
  } catch (e) {
    console.error('saveInstalledApps error:', e)
  }
}

export function installApp(app) {
  const current = getInstalledApps()
  if (current.some((a) => a.id === app.id)) return current
  const updated = [...current, app]
  saveInstalledApps(updated)
  return updated
}

export function uninstallApp(id) {
  const current = getInstalledApps()
  const updated = current.filter((a) => a.id !== id)
  saveInstalledApps(updated)
  return updated
}

export function isInstalled(id) {
  if (!id && id !== 0) return false
  return getInstalledApps().some((a) => a.id === id)
}
