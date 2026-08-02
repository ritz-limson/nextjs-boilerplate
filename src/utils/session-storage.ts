/**
 * Checks if sessionStorage is available
 */
const isBrowser = () => typeof window !== 'undefined'

export const sessionStorage = {
  /**
   * Get item from sessionStorage
   */
  get<T>(key: string): T | null {
    if (!isBrowser()) return null

    try {
      const item = window.sessionStorage.getItem(key)
      return item !== null ? (JSON.parse(item) as T) : null
    } catch (error) {
      console.error(`Failed to get "${key}" from sessionStorage:`, error)
      return null
    }
  },

  /**
   * Save item to sessionStorage
   */
  set<T>(key: string, value: T): boolean {
    if (!isBrowser()) return false

    try {
      window.sessionStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Failed to set "${key}" in sessionStorage:`, error)
      return false
    }
  },

  /**
   * Remove item from sessionStorage
   */
  remove(key: string): boolean {
    if (!isBrowser()) return false

    try {
      window.sessionStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Failed to remove "${key}" from sessionStorage:`, error)
      return false
    }
  },

  /**
   * Remove property from item in sessionStorage
   */
  removeProperty(key: string, property: string): boolean {
    if (!isBrowser()) return false

    try {
      const item = sessionStorage.get<Record<string, unknown>>(key)
      if (!item) return false

      delete item[property]

      sessionStorage.set(key, item)
      return true
    } catch (error) {
      console.error(`Error removing property "${property}" from "${key}":`, error)
      return false
    }
  },

  /**
   * Clear all sessionStorage
   */
  clear(): boolean {
    if (!isBrowser()) return false

    try {
      window.sessionStorage.clear()
      return true
    } catch (error) {
      console.error('Failed to clear all sessionStorage:', error)
      return false
    }
  },

  /**
   * Check if key exists
   */
  has(key: string): boolean {
    if (!isBrowser()) return false

    try {
      return window.sessionStorage.getItem(key) !== null
    } catch (error) {
      console.error(`Failed to check "${key}" in sessionStorage:`, error)
      return false
    }
  },
}
