import api from '@/lib/api'

export const getRequest = async <T>(url: string): Promise<T | null> => {
  try {
    const { data } = await api.get<T>(url)
    return data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const postRequest = async <T, U>(url: string, val: U): Promise<T | null> => {
  try {
    const { data } = await api.post<T>(url, val)
    return data
  } catch (error) {
    console.log(error)
    return null
  }
}
