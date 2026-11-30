import { initializeApp, type FirebaseApp } from 'firebase/app'
import {
  connectFirestoreEmulator,
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
  setDoc,
  type Firestore,
} from 'firebase/firestore/lite'
import type { Auth, User } from 'firebase/auth'
import type { SiteContent } from './content'
import { normalizeContent } from './content'
import { normalizeProjectMap, type MapProject } from './projectMap'

export const ADMIN_USERNAME = 'phuocvh'
export const ADMIN_EMAIL = 'phuocvh@vhphuoc.shop'

const env = import.meta.env
const useEmulator = env.VITE_FIREBASE_EMULATOR === '1'

const config = useEmulator
  ? {
      apiKey: 'demo-key',
      authDomain: 'demo-vhp-media.firebaseapp.com',
      projectId: 'demo-vhp-media',
      appId: 'demo-app',
    }
  : {
      apiKey: env.VITE_FIREBASE_API_KEY,
      authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: env.VITE_FIREBASE_APP_ID,
    }

export const isFirebaseConfigured = Boolean(config.apiKey && config.projectId && config.appId && config.authDomain)

let app: FirebaseApp | null = null
let db: Firestore | null = null
let authPromise: Promise<Auth> | null = null

function getApp(): FirebaseApp {
  if (!isFirebaseConfigured) throw new Error('firebase-not-configured')
  if (!app) app = initializeApp(config)
  return app
}

function getDb(): Firestore {
  if (!db) {
    db = getFirestore(getApp())
    if (useEmulator) connectFirestoreEmulator(db, '127.0.0.1', 8080)
  }
  return db
}

const contentRef = () => doc(getDb(), 'site', 'content')

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([p, new Promise<T>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))])
}

/** Returns the stored content, or null when Firebase is unconfigured, the doc is missing, or the request fails. */
export async function fetchContent(timeoutMs = 6000): Promise<SiteContent | null> {
  if (!isFirebaseConfigured) return null
  try {
    if (authPromise) await authPromise
    const snap = await withTimeout(getDoc(contentRef()), timeoutMs)
    return snap.exists() ? normalizeContent(snap.data()) : null
  } catch {
    return null
  }
}

export async function saveContent(content: SiteContent): Promise<void> {
  await getAuth()
  const clean = JSON.parse(JSON.stringify(content)) as SiteContent
  await setDoc(contentRef(), { ...clean, updatedAt: serverTimestamp() })
}

export function getAuth(): Promise<Auth> {
  if (!authPromise) {
    authPromise = import('firebase/auth').then(({ getAuth: get, connectAuthEmulator }) => {
      const auth = get(getApp())
      if (useEmulator) connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
      return auth
    })
  }
  return authPromise
}

export async function onAdminState(cb: (user: User | null) => void): Promise<() => void> {
  const auth = await getAuth()
  const { onAuthStateChanged } = await import('firebase/auth')
  return onAuthStateChanged(auth, cb)
}

export function isAdmin(user: User | null): boolean {
  return !!user && user.email === ADMIN_EMAIL
}

export type LoginError = 'invalid' | 'too-many' | 'network' | 'unknown'

export async function login(username: string, password: string): Promise<LoginError | null> {
  if (username.trim().toLowerCase() !== ADMIN_USERNAME || !password) return 'invalid'
  const auth = await getAuth()
  const { signInWithEmailAndPassword, signOut } = await import('firebase/auth')
  try {
    const cred = await signInWithEmailAndPassword(auth, ADMIN_EMAIL, password)
    if (!isAdmin(cred.user)) {
      await signOut(auth)
      return 'invalid'
    }
    return null
  } catch (e) {
    const code = (e as { code?: string }).code ?? ''
    if (code === 'auth/too-many-requests') return 'too-many'
    if (code === 'auth/network-request-failed') return 'network'
    if (
      ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found', 'auth/invalid-email', 'auth/user-disabled'].includes(code)
    )
      return 'invalid'
    return 'unknown'
  }
}

export async function logout(): Promise<void> {
  const auth = await getAuth()
  const { signOut } = await import('firebase/auth')
  await signOut(auth)
}

const projectMapRef = () => doc(getDb(), 'private', 'projectMap')

export type ProjectMapResult = { ok: true; projects: MapProject[] | null } | { ok: false; error: 'denied' | 'network' }

/** Owner-only document; `projects: null` means it has not been created yet. */
export async function fetchProjectMap(): Promise<ProjectMapResult> {
  try {
    await getAuth()
    const snap = await withTimeout(getDoc(projectMapRef()), 10000)
    return { ok: true, projects: snap.exists() ? normalizeProjectMap(snap.data()) : null }
  } catch (e) {
    const code = (e as { code?: string }).code ?? ''
    return { ok: false, error: code.includes('permission-denied') ? 'denied' : 'network' }
  }
}

export async function saveProjectMap(projects: MapProject[]): Promise<void> {
  await getAuth()
  await setDoc(projectMapRef(), { projects: JSON.parse(JSON.stringify(projects)), updatedAt: serverTimestamp() })
}
