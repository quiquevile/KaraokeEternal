import HttpApi from 'lib/HttpApi'

const api = new HttpApi('')

export async function isNameInUse (name: string, excludeUserId?: number): Promise<boolean> {
  try {
    const res = await api.post<{ inUse: boolean }>('users/name-check', {
      body: { name, excludeUserId },
    })

    return res.inUse === true
  } catch {
    return false
  }
}
