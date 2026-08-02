/**
 * Checks if localStorage is available
 */
const isBrowser = () => typeof window !== 'undefined'

export const localStorage = {
  /**
   * Get item from localStorage
   */
  get<T>(key: string): T | null {
    if (!isBrowser()) return null

    try {
      const item = window.localStorage.getItem(key)
      return item !== null ? (JSON.parse(item) as T) : null
    } catch (error) {
      console.error(`Failed to get "${key}" from localStorage:`, error)
      return null
    }
  },

  /**
   * Save item to localStorage
   */
  set<T>(key: string, value: T): boolean {
    if (!isBrowser()) return false

    try {
      window.localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Failed to set "${key}" in localStorage:`, error)
      return false
    }
  },

  /**
   * Remove item from localStorage
   */
  remove(key: string): boolean {
    if (!isBrowser()) return false

    try {
      window.localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Failed to remove "${key}" from localStorage:`, error)
      return false
    }
  },

  /**
   * Remove property from item in localStorage
   */
  removeProperty(key: string, property: string): boolean {
    if (!isBrowser()) return false

    try {
      const item = localStorage.get<Record<string, unknown>>(key)
      if (!item) return false

      delete item[property]

      localStorage.set(key, item)
      return true
    } catch (error) {
      console.error(`Error removing property "${property}" from "${key}":`, error)
      return false
    }
  },

  /**
   * Clear all localStorage
   */
  clear(): boolean {
    if (!isBrowser()) return false

    try {
      window.localStorage.clear()
      return true
    } catch (error) {
      console.error('Failed to clear all localStorage:', error)
      return false
    }
  },

  /**
   * Check if key exists
   */
  has(key: string): boolean {
    if (!isBrowser()) return false

    try {
      return window.localStorage.getItem(key) !== null
    } catch (error) {
      console.error(`Failed to check "${key}" in localStorage:`, error)
      return false
    }
  },
}
