// Accounts for the sign-in demo (iterations 12 and 14): a phone number and a
// 4-digit PIN.
//
// Demo only. There's no server in this prototype, so accounts live in this
// browser, and the PIN is kept as typed. A real app keeps accounts on a server,
// never stores a PIN as typed, limits wrong tries, and confirms the number with
// a one-time code. This is here to show the flow, not to protect anything.

const KEY = 'saathi:accounts'

type Accounts = Record<string, { pin: string; at: number }>

function read(): Accounts {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Accounts
  } catch {
    return {}
  }
}

function write(all: Accounts) {
  try {
    localStorage.setItem(KEY, JSON.stringify(all))
  } catch {
    // private mode or storage full: the account lasts for this visit only
  }
}

export function hasAccount(phone: string): boolean {
  return Boolean(phone && read()[phone])
}

/** Creates the account, or gives it a new PIN (after "Forgot PIN"). */
export function saveAccount(phone: string, pin: string) {
  write({ ...read(), [phone]: { pin, at: Date.now() } })
}

export function pinMatches(phone: string, pin: string): boolean {
  return read()[phone]?.pin === pin
}

/** "Delete my details" removes the accounts too. */
export function forgetAccounts() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // nothing stored
  }
}
