import { createClient } from '@/utils/supabase/client'

export class AuthController {
  private supabase = createClient()

  async signIn(email: string, password: string) {
    return await this.supabase.auth.signInWithPassword({
      email,
      password,
    })
  }

  async signUp(email: string, password: string) {
    return await this.supabase.auth.signUp({
      email,
      password,
    })
  }

  async getSession() {
    const { data } = await this.supabase.auth.getSession()
    return data.session
  }

  async signOut() {
    return await this.supabase.auth.signOut()
  }
}
