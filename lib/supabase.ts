import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://guytvxayrbeibfnqvmxl.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1eXR2eGF5cmJlaWJmbnF2bXhsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2NzkxNDQsImV4cCI6MjA5MzI1NTE0NH0.YJEKCG2fW4V5odK3ocrq0VLVon-LpUiMNNWLMXcn0Zs'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
