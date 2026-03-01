import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://smmgmimlumetuotvnaro.supabase.co"
const supabaseKey = "sb_publishable_53ZTsEYyoWEy-gOalDEq6A_PEeOBLx7"

export const supabase = createClient(supabaseUrl, supabaseKey)